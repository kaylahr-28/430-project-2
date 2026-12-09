const models = require('../models');
const Post = models.Post;
const mongoose = require('mongoose');


const makerPage = async (req, res) => {
    return res.render('app');
};

const feedPage = async (req, res) => {
    return res.render('feed');
}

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
        return res.status(201).json({ title: newPost.title, artist: newPost.artist, rank: newPost.rank, desc: newPost.desc ? newPost.desc : '', date: newPost.date, username:newPost.username });
        //  return res.json({ redirect: '/maker' });
    } catch (err) {
        console.log(err);
        if (err.code === 11000) {
            return res.status(400).json({ error: 'Post already exists!' });
        }
        return res.status(500).json({ error: 'An error occurred while making post!' });
    }
}

const getPosts = async (req, res) => {
    try {
        const query = { owner: req.session.account._id };
        const docs = await Post.find(query).select('title artist rank desc date username').lean().exec();
        return res.json({ posts: docs });
    } catch (err) {
        console.log(err);
        return res.status(500).json({ error: 'Error retrieving posts :(' });
    }
};


const getFeed = async (req, res) => {
    try {
        //usecreatehexfrom string maybe, or get string out of the array
        //find all users in the following array
        const following = req.session.account.following.map(id => mongoose.Types.ObjectId.createFromHexString(id));
        const query = { owner: { $in: following } };

        console.log('the query:', following);
        const docs = await Post.find(query).lean().exec();
        console.log('feed', docs);
        return res.json({ feed: docs });
    } catch (err) {
        console.log(err);
        return res.status(500).json({ error: 'Error retrieving users :(' });
    }
};

const checkFeed = async(req,res)=>{
    try{
        console.log(req.params);
           const following = req.session.account.following.map(id => mongoose.Types.ObjectId.createFromHexString(id));
        const query = { owner: { $in: following } };

  const user = mongoose.Types.ObjectId.createFromHexString(req.params.userId);
        const myAccount = await Account.findOne({ _id: req.session.account._id });
        if (myAccount.following.includes(user)) {
             //following
            return res.status(200).json({ isFollowed:true });
        } else {
         //not following
       return res.status(200).json({ isFollowed:false });
        };
    }catch(err){
     console.log(err);

        return res.status(500).json({ error: 'Error occurred while getting followed info' });
   
    }

}

module.exports = {
    makerPage, makePost, getPosts, getFeed, feedPage, checkFeed
};