const helper = require('./helper.js');
const React = require('react');
const { useState, useEffect } = React;
const { createRoot } = require('react-dom/client');




const handlePost = (e, onPostAdded, closePopup) => {

    e.preventDefault();
    console.log("e.cancelable?", e.cancelable)
    closePopup();
    helper.hideError();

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

const CreatePostBtn = ({ onShowPopup }) => {
    return (
        <button id='createBtn' className="button is-success has-text-white px-3" onClick={onShowPopup}>Create Post!</button>
    );
}

const PostForm = (props) => {

    useEffect(() => {

        if (props.showPopup) {
            helper?.showPostForm();
        } else {
            helper?.hidePostForm();

        }
    }, [props.showPopup]);
    return (
        <div id="postOverlay" className='modal'>
            <div class="modal-background"></div>
            <div id='postContentClose' className='modal-content has-background-primary p-4' onClick={(e) => e.stopPropagation()}>

                <form id='postForm'
                    onSubmit={(e) => handlePost(e, props.triggerReload, props.closePopup)}
                    name='postForm'
                    action='/maker'
                    method='POST'
                    className='postForm is-flex is-flex-direction-column'>
                    <h2 className="is-size-3 has-text-warning  has-text-weight-bold">Create Your Post</h2>
                    <div className='field'>
                        <label className='label' htmlFor='songName'>Song Title: </label>
                        <div className='control'>
                            <input id='songTitle' type='text' name='title' placeholder='Song Name' />
                        </div>
                    </div>
                    <div className='field'>
                        <label className='label' htmlFor='songArtist'>Artist: </label>
                        <div className='control'>

                            <input id='songArtist' type='text' name='artist' placeholder='Artist Name' />
                        </div>
                    </div>
                    <div className='field'>
                        <label className='label' htmlFor='songRank'>Ranking (/5): </label>
                        <div className='control'>

                            <input id='songRank' type='number' min='0' max='5' name='rank' />
                        </div>
                    </div>
                    <div className='field'>
                        <label className='label' htmlFor='songDesc'>Description: </label>
                        <div className='control'>

                            <input id='songDesc' type='text' name='desc' placeholder='Reasoning' />
                        </div>
                    </div>
                    <input className='makePostSubmit' type='submit' value='Create Post' />
                </form>
                <button className='closePopup button' type='button'  >Cancel</button>
                {/* <button class="modal-close is-large" onClick={closePopup} aria-label="close"></button> */}
            </div>
        </div>

    );

};

const PostList = (props, showPopup) => {
    const [posts, setPosts] = useState(props.posts);

    const formatDate = (date) => {
        const dateFormat = new Intl.DateTimeFormat('en-US', {
            month: 'long',
            day: 'numeric',
            year: 'numeric'
        });
        return dateFormat.format(date);
    }

    //open and close create post popup
    useEffect(() => {

        if (props.showPopup) {
            helper?.showPostForm();
        } else {
            if (document.getElementById('postOverlay')) {
                helper?.hidePostForm();

            }
        }
    }, [props.showPopup]);

    useEffect(() => {
        const loadPostsFromServer = async () => {
            const response = await fetch('/getPosts');
            const data = await response.json();
            setPosts(data.posts);
        };
        loadPostsFromServer();
    }, [props.reloadPosts]);

    if (posts.length === 0) {
        return (
            <div className='postList'>
                <h3 className='emptyPosts is-size-3  has-text-weight-bold has-text-warning'>No Posts Yet...</h3>
            </div>
        );
    }

    const postNodes = posts.map(post => {
        return (
            <div key={post._id} className='post is-flex is-flex-direction-column is-justify-content-center has-background-info p-3 has-text-warning'>
                <div class='songTitleRank is-flex is-flex-direction-row is-justify-content-space-between'>
                    <h3 className='songTitle is-size-3 has-text-weight-bold'>{post.title} by {post.artist}</h3>
                    <div className='songRankStar is-flex is-flex-direction-row'>
                        <h3 className='songRank is-size-3 is-flex is-flex-direction-row is-align-items-center'>{post.rank}/5</h3>
                        <img src='/assets/img/star-solid.svg' alt='star' className='starSvg pl-3' />
                    </div>
                </div>
                {/**if a description was given, add it to display */}
                {post.desc ? <p className='songDesc is-size-4'>{post.desc}</p> : <></>}
                <div class='songUserDate is-flex is-flex-direction-row is-align-items-center is-justify-content-space-between mt-4'>
                    <div className='is-flex is-flex-direction-row is-align-items-center'>
                        <img src='/assets/img/musicnote.png' alt='music note' className='postImg' />
                        <h4 className='p-3 has-text-weight-bold'>{post.username}</h4>
                    </div>
                    <h4 className='is-size-5'>Created {formatDate(post.dateCreated)}</h4>
                </div>
            </div>
        );
    });

    return (
        <div className='postList is-flex is-flex-direction-column is-justify-content-center'>
            {postNodes}
        </div>
    );
};
const App = () => {
    const [reloadPosts, setReloadPosts] = useState(false);
    const [showPopup, setShowPopup] = useState(false);

    return (
        <div className='is-flex is-flex-direction-column is-justify-content-center is-align-items-center my-3 makerPg'>
            <h3 className='is-size-3 has-text-warning has-text-weight-bold'>My Posts</h3>
            <CreatePostBtn
                onShowPopup={() => setShowPopup(true)} />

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
