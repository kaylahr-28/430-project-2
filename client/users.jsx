/**
 * users: component for users page. shows list of users and gives option to follow/unfollow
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

//called on follow btn click, passes id of (un)followed user to helper function
const handleFollow = (e, onFollowClick, id) => {
    let targetId = id;
    e.preventDefault();
     helper.hideModal('.errorContainer');
    console.log('following this id', targetId);
    helper.sendPost(e.target.action, { targetId }, onFollowClick);
    return false;
}

/**
 * FollowButton: dynamically changes state based on whether
 * user is followed or unfollowed.
 * @param {*} props 
 * @returns 
 */
const FollowButton = (props) => {
    const [isFollowed, setIsFollowed] = useState(false);
    const [btnVal, setBtnVal] = useState('Follow')
    //change text based on follow state
    useEffect(() => {
        if (isFollowed) setBtnVal("Unfollow"); else setBtnVal("Follow");

    }, [isFollowed])

 // fetch saved state from mongo whenever page loads
  useEffect(() => {
    //dont run if this prop isnt properly loaded in yet
     if (!props.targetId) return;
    const followStatus = async () => {
            const response = await fetch(`/checkFollow/${props.targetId}`);
            const data = await response.json();
        setIsFollowed(data.isFollowed);
      };
         followStatus();
    },[props.targetId])

    return (
        <input type='submit' className={isFollowed ? 'button has-background-success followBtn':'button has-background-link has-text-warning followBtn'} onClick={() => setIsFollowed(!isFollowed)} value={btnVal} />
    )
}

/**
 * UserList: generates list of divs for each user
 * @param {*} props 
 * @returns 
 */
const UserList = (props) => {
    const [users, setUsers] = useState([]);
    const [following, setFollowing] = useState([]);
    const formatDate = (date) => {
        const dateFormat = new Intl.DateTimeFormat('en-US', {
            month: 'long',
            year: 'numeric'
        });
        return dateFormat.format(date);
    }

    useEffect(() => {

        //change trigger reload whenever event is sent
        socket.on('data_changed', props.triggerReload);

        return () => {
            socket.off('data_changed', props.triggerReload);
        };
    }, []);

    //fetches data on all users and current user's follow list from server
    useEffect(() => {
        const loadUsersFromServer = async () => {
            const myRes = await fetch('/getSelf');
            const myData = await myRes.json();
            setFollowing(myData);

            console.log('acc data from user pg', myData);
            const response = await fetch('/getUsers');
            const data = await response.json();
            setUsers(data.users);
        };
        loadUsersFromServer();
    }, [props.reloadUsers]);

    useEffect(() => {
        //change trigger reload whenever event is sent
        socket.on('data_changed', props.triggerReload);

        return () => {
            socket.off('data_changed', props.triggerReload);
        };
    }, []);



    const userNodes = users.map(user => {
        return (<form onSubmit={(e) => {
            handleFollow(e, props.triggerReload, user._id);
        }}
            name='postForm'
            action='/controlFollow'
            method='POST'
            className='postForm'>
            <div key={user._id} className='is-flex is-flex-direction-row is-justify-content-space-between p-3 has-text-warning user'>
                <div className='is-flex is-flex-direction-column'>
                    <div className='is-flex is-flex-direction-row is-align-items-center'>
                        <img src='/assets/img/musicnote.png' alt='music note' className='postImg' />
                        <h3 className='username is-size-4 p-3 has-text-weight-bold'>{user.username}</h3>
                    </div>
                    <h4 className='has-text-primary'>Joined {formatDate(user.dateCreated)}</h4>
                </div>
                {/* pass target id to follow btn*/}
                <FollowButton
                targetId={user._id} />
            </div></form >
        );
    });

    return (
          users.length === 0 ?
        
            <div className='postList is-flex is-flex-direction-column is-justify-content-center'>
                <h3 className='emptyPosts has-text-centered has-text-primary'>No Other Users Yet...</h3>
                <Ad/>
            </div>
    :
        <div className='postList is-flex is-flex-direction-column is-justify-content-center'>
            <Ad/>
            {userNodes}
        </div>
    );
};

const App = () => {
    const [reloadUsers, setReloadUsers] = useState(false);
    return (
        <div className='is-flex is-flex-direction-column is-justify-content-center is-align-items-center my-3'>
                   <h1 className='has-text-primary is-size-1 has-text-weight-bold mt-6'>All Users</h1>
            <div id='posts'>
                <UserList
                    triggerReload={() => setReloadUsers(!reloadUsers)}
                    reloadUsers={reloadUsers} />
            </div>
        </div>
    );
};

const init = () => {
    const root = createRoot(document.getElementById('users'));
    root.render(<App />);
};

window.onload = init;
