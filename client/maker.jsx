/**
 * maker: Create Post page. displays user's posts and lets them create more
 */
const helper = require('./helper.js');
const React = require('react');
const { useState, useEffect } = React;
const { createRoot } = require('react-dom/client');
const { Ad } = require('./Ad.jsx');

document.querySelector('.errorClose')?.addEventListener('click', () => {
    helper.hideModal('.errorContainer');
});

//called on form submit
const handlePost = (e, onPostAdded, closePopup) => {

    e.preventDefault();
    console.log("e.cancelable?", e.cancelable)
    closePopup();
    helper.hideModal('.errorContainer');

    const title = e.target.querySelector("#songTitle").value;
    const artist = e.target.querySelector("#songArtist").value;
    const rank = e.target.querySelector("#songRank").value;
    let desc = e.target.querySelector('#songDesc').value;
    if (!desc) desc = '';

    if (!title || !rank || !artist) {
        helper.handleError(('All fields are required!'));
        return false;
    }

    helper.sendPost(e.target.action, { title, artist, rank, desc }, onPostAdded);
    return false;
}

/**
 * CreatePostBtn: button on create post form, calls callback function
 * @param {*} onShowPopup 
 * @returns 
 */
const CreatePostBtn = ({ onShowPopup }) => {
    return (
        <button id='createBtn' className="button is-success has-text-white px-3 mx-3" onClick={onShowPopup}>Create Post!</button>
    );
}

/**
 * PostForm: popup form for creating a post.
 * @param {*} props 
 * @returns 
 */
const PostForm = (props) => {

    //controls visibility of popup based on showPopup value
    useEffect(() => {
        if (props.showPopup) {
            helper?.showModal('#postOverlay');
        } else {
            helper?.hideModal('#postOverlay');
        }
    }, [props.showPopup]);

    return (
        <div id="postOverlay" className='modal'>
            <div class="modal-background"></div>
            <div id='postContentClose' className='modal-content p-4 is-flex is-flex-direction-column is-justify-content-center is-align-items-center' onClick={(e) => e.stopPropagation()}>
                <form id='postForm'
                    onSubmit={(e) => handlePost(e, props.triggerReload, props.closePopup)}
                    name='postForm'
                    action='/maker'
                    method='POST'
                    className='postForm is-flex is-flex-direction-column is-justify-content-center is-align-items-center'>
                    <h2 className="is-size-3 has-text-warning has-text-weight-bold p-3">Create Your Post</h2>
                    <div className='field mb-3'>
                        <label className='label has-text-warning' htmlFor='songName'>Song Title: </label>
                        <div className='control'>
                            <input id='songTitle' type='text' name='title' placeholder='Song Title' />
                        </div>
                    </div>
                    <div className='field mb-3'>
                        <label className='label has-text-warning' htmlFor='songArtist'>Artist: </label>
                        <div className='control'>

                            <input id='songArtist' type='text' name='artist' placeholder='Artist Name' />
                        </div>
                    </div>
                    <div className='field is-flex is-flex-direction-row mx-2'>
                        <label className='label has-text-warning mr-3' htmlFor='songRank'>Ranking (out of 5): </label>
                        <div className='control'>

                            <input id='songRank' type='number' min='0' max='5' name='rank' />
                        </div>
                    </div>
                    <div className='field'>
                        <label className='label has-text-warning' htmlFor='songDesc'>Description: </label>
                        <div className='control'>

                            <textarea id='songDesc' type='text' name='desc' placeholder='Reasoning'></textarea>
                        </div>
                    </div>
                    <div className='is-flex is-flex-direction-row m-3 is-align-items-center'>
                        <input className='makePostSubmit button has-background-success' type='submit' value='Create Post' />
                        <button className='modal-close closePopup button is-text closeBtn ml-6' onClick={props.closePopup} type='button'  >Cancel</button>
                    </div>
                </form>
            </div>
        </div>
    );
};

const PostNode = (props) => {
    const formatDate = (date) => {
        const dateFormat = new Intl.DateTimeFormat('en-US', {
            month: 'long',
            day: 'numeric',
            year: 'numeric'
        });
        return dateFormat.format(date);
    }

    //do not show post info if it isnt supposed to be in this user's feed
    // if (!isFeed)return null;

    return (
        <div key={props._id} className='post is-flex is-flex-direction-column is-justify-content-center has-background-info p-3 has-text-warning'>
            <div class='songTitleRank is-flex is-flex-direction-row is-justify-content-space-between'>
                <h3 className='songTitle is-size-3 has-text-weight-bold'>{props.title} by {props.artist}</h3>
                <div className='songRankStar is-flex is-flex-direction-row'>
                    <h3 className='songRank is-size-3 is-flex is-flex-direction-row is-align-items-center'>{props.rank}/5</h3>
                    <img src='/assets/img/star-solid.svg' alt='star' className='starSvg pl-3' />
                </div>
            </div>
            {/**if a description was given, add it to display */}
            {props.desc ? <p className='songDesc is-size-4'>{props.desc}</p> : <></>}
            <div class='songUserDate is-flex is-flex-direction-row is-align-items-center is-justify-content-space-between mt-4'>
                <div className='is-flex is-flex-direction-row is-align-items-center'> <img src='/assets/img/musicnote.png' alt='music note' className='postImg' />
                    <h4 className='p-3 has-text-weight-bold has-text-primary'>{props.username}</h4>
                </div>
                <h4 className='is-size-5 has-text-primary'>{formatDate(props.dateCreated)}</h4>
            </div>
        </div>

    );
}

/**
 * PostList: generates list of divs for each post created by the user
 * @param {*} props 
 * @returns 
 */
const PostList = (props) => {
    const [posts, setPosts] = useState(props.posts);

    //open and close create post popup
    useEffect(() => {
        if (props.showPopup) {
            helper?.showModal('#postOverlay');
        } else {
            if (document.getElementById('postOverlay')) {
                helper?.hideModal('#postOverlay');
            }
        }
    }, [props.showPopup]);

    //fetches posts from server
    useEffect(() => {
        const loadPostsFromServer = async () => {
            const response = await fetch('/getPosts');
            const data = await response.json();
            setPosts(data.posts);
        };
        loadPostsFromServer();
    }, [props.reloadPosts]);

    const postNodes = posts.length === 0 ?
        <h3 className='emptyPosts has-text-weight-bold has-text-primary mb-6'>No Posts Yet...</h3>
        : posts.map(post => {
            return (
                <PostNode
                    _id={post._id}
                    title={post.title}
                    artist={post.artist}
                    rank={post.rank}
                    desc={post.desc}
                    dateCreated={post.dateCreated}
                    username={post.username}
                />
            );
        })


    return (
        posts.length === 0 ?
            <div className='postList is-flex is-flex-direction-column is-justify-content-center is-align-items-center'>
                {postNodes}
                <CreatePostBtn
                    onShowPopup={props.onShowPopup} />
                <Ad />
            </div> :
            <div className='postList is-flex is-flex-direction-column is-justify-content-center is-align-items-center mt-6'>

                <CreatePostBtn
                    onShowPopup={props.onShowPopup} />
                <Ad />
                {postNodes}
            </div>
    );
};

const App = () => {
    const [reloadPosts, setReloadPosts] = useState(false);
    const [showPopup, setShowPopup] = useState(false);

    return (
        <div className='is-flex is-flex-direction-column is-justify-content-center is-align-items-center my-3 makerPg'>
            <h1 className='is-size-1 has-text-primary has-text-weight-bold mt-6'>My Posts</h1>

            {showPopup ? <div id="makePost">
                <PostForm
                    showPopup={showPopup}
                    closePopup={() => setShowPopup(false)}
                    triggerReload={() => setReloadPosts(!reloadPosts)} />
            </div>
                : null}

            <div id="posts" className='is-flex is-flex-direction-column'>
                <PostList posts={[]}
                    showPopup={showPopup}
                    onShowPopup={() => setShowPopup(true)}
                    reloadPosts={reloadPosts} />
            </div>
        </div>
    );
};

const init = () => {
    const root = createRoot(document.getElementById('app'));
    root.render(<App />);
};

window.onload = init;
