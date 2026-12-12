const models = require('../models');
const Post = models.Post;
const Account = models.Account;
const mongoose = require('mongoose');


const makerPage = async (req, res) => {
    return res.render('app', {
        username: req.session.account.username
    });
};

const feedPage = async (req, res) => {
    return res.render('feed', {
        username: req.session.account.username
    });
}

//controls creation of a post
const makePost = async (req, res) => {
    if (!req.body.title || !req.body.rank || !req.body.artist) {
        return res.status(400).json({ error: 'Both song title, artist, and ranking are required!' });
    }

    //part e- adding description of the post
    const postData = {
        title: req.body.title,
        rank: req.body.rank,
        artist: req.body.artist,
        owner: req.session.account._id,
        desc: req.body.desc,
        date: req.body.date,
        username: req.session.account.username,
    };

    try {
        const newPost = new Post(postData);
        const io = req.app.get('io');
        await newPost.save();
        io.emit('data_changed', newPost);
        return res.status(201).json({
            owner: newPost.owner,
            title: newPost.title,
            artist: newPost.artist,
            rank: newPost.rank,
            desc: newPost.desc ? newPost.desc : '',
            date: newPost.date,
            username: newPost.username
        });
    } catch (err) {
        console.log(err);
        if (err.code === 11000) {
            return res.status(400).json({ error: 'Post already exists!' });
        }
        return res.status(500).json({ error: 'An error occurred while making post!' });
    }
}

//retrieves all of a user's posts
const getPosts = async (req, res) => {
    try {
        const query = { owner: req.session.account._id };
        const docs = await Post.find(query).select('title artist rank desc date username owner').lean().exec();
        return res.json({ posts: docs });
    } catch (err) {
        console.log(err);
        return res.status(500).json({ error: 'Error retrieving posts :(' });
    }
};

//retrieves all of a user's feed (posts from accounts they follow)
const getFeed = async (req, res) => {
    try {
        const myAccount = await Account.findById(req.session.account._id);
        console.log('myAccount', myAccount);

        //making sure theyre all mongo objectids
        const following = myAccount.following.map(
            (id) => new mongoose.Types.ObjectId(String(id)));

        //find all posts made by users in the following array
        const docs = await Post.find({ owner: { $in: following } }).sort({ createdAt: -1 }).lean().exec();

        return res.json({ feed: docs });
    } catch (err) {
        console.log(err);
        return res.status(500).json({ error: 'Error retrieving users :(' });
    }
};


module.exports = {
    makerPage, makePost, getPosts, getFeed, feedPage
};