/**
 * feed: component for feed page. displays posts from users that are followed
 */
const helper = require('./helper.js');
const React = require('react');
const { useState, useEffect } = React;
const { createRoot } = require('react-dom/client');
const { Ad } = require('./Ad.jsx');
const io = require('socket.io-client');
const socket = io({ autoconnect: false });

document.querySelector('.errorClose')?.addEventListener('click', () => {
   helper.hideModal('.errorContainer');
});

/**
 * PostNode: holds information for each post. isFeed variable represents 
 * if the post should be included within the user's feed 
 * @param {*} props 
 * @returns div of post info
 */
const PostNode = (props)=>{ 
    const [isFeed, setIsFeed]=useState(true);
    const formatDate = (date) => {
        const dateFormat = new Intl.DateTimeFormat('en-US', {
            month: 'long',
            day: 'numeric',
            year: 'numeric'
        });
        return dateFormat.format(date);
    }
 
    //do not show post info if it isnt supposed to be in this user's feed
    if (!isFeed)return null;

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
 * FeedList: receives feed variable as a prop and generates divs 
 * for all posts in the feed
 * @param {*} props feed, setFeed, reloadFeed, triggerReload
 * @returns list of posts
 */
const FeedList = (props) => {
    //fetches feed from server, called whenever reloadFeed is changed
    useEffect(() => {
        const loadFeedFromServer = async () => {
            const response = await fetch('/getFeed');
           
            const data = await response.json();
            props.setFeed(data.feed || []);

        };
        loadFeedFromServer();
    }, [props.reloadFeed]);

    //watch account for changes and update feed whenever there's a change
    useEffect(() => {
         socket.connect();

        //change trigger reload whenever event is sent
        socket.on('data_changed', props.triggerReload);

        return () => {
            socket.off('data_changed', props.triggerReload);
             socket.disconnect();
        };
    }, []);

    const postNodes = props.feed.map(post => {
        return (
            <PostNode
            key={post._id}
            rank={post.rank}
            targetId={post.owner}
            title={post.title}
            artist={post.artist}
            desc={post.desc}
            owner={post.owner}
            username={post.username}
            dateCreated={post.dateCreated}
            
            />
        );
    });

    //different arrangement of ad and content based on whether feed is empty or not
    return ( 
          props.feed.length === 0?
           <div className='postList is-flex is-flex-direction-column is-justify-content-center is-align-items-center'>
                <h3 className='emptyPosts has-text-primary has-text-centered'>Your feed is looking quiet ...</h3>
                <Ad/>
            </div>
        :
         <div className='postList is-flex is-flex-direction-column is-justify-content-center is-align-items-center'>
           <Ad/>
            {postNodes} 
        </div>
    );
};



const App = () => {
    const [reloadFeed, setReloadFeed] = useState(true);
      const [feed, setFeed] = useState([]);

    return (
        <div className='is-flex is-flex-direction-column is-justify-content-center is-align-items-center my-3 feedPg'>
                    <h1 className='is-size-1 has-text-primary has-text-weight-bold mt-6'>My Feed</h1>
            <div id='posts'>
                <FeedList
                    triggerReload={() => setReloadFeed(!reloadFeed)}
                    reloadFeed={reloadFeed} 
                    feed={feed}
                    setFeed={setFeed}/>
            </div>
        </div>
    );
};

const init = () => {
    const root = createRoot(document.getElementById('feed'));
    root.render(<App />);
};

window.onload = init;
