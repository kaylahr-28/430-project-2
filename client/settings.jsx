//First, we will require our helper code into this
// file(which we can do because of webpack), as well as
// the React and ReactDOM / client libraries.We will 

// grab the functions we need out of them
const helper = require('./helper.js');
const React = require('react');
import { createRoot } from 'react-dom/client';

document.querySelector('.errorClose')?.addEventListener('click', () => {
    helper.hideError();
});

const handleLogin = (e) => {
    e.preventDefault();
    helper.hideError();

    const username = e.target.querySelector('#user').value;
    const pass = e.target.querySelector("#pass").value;

    if (!username || !pass) {
        helper.handleError('Username or password is empty!');
        return false;
    }

    helper.sendPost(e.target.action, { username, pass });
    return false;
}

const handleChangePass = (e) => {
    e.preventDefault();
    helper.hideError();

    //  const oldPass = e.target.querySelector("#user").value;
    const pass = e.target.querySelector("#pass").value;
    const pass2 = e.target.querySelector("#pass2").value;

    if (!pass || !pass2) {
        helper.handleError('All fields are required!');
        return false;
    }

    if (pass !== pass2) {
        helper.handleError('Passwords do not match!');
        return false;
    }

    helper.sendPost(e.target.action, { pass, pass2 });
    return false;
}

const LoginWindow = (props) => {
    return (
        <form id='loginForm'
            name='loginForm'
            onSubmit={handleLogin}
            action='/login'
            method="POST"
            className='mainForm'>
            <label htmlFor='username'>Username: </label>
            <input id='user' type='text' name='username' placeholder='username' />
            <label htmlFor='pass'>Password: </label>
            <input id='pass' type='password' name='pass' placeholder='password' />
            <input className='formSubmit' type='submit' value='Sign in' />
        </form>
    );
};

const ChangePassForm = (props) => {
    return (
        <form id='signupForm'
            name='signupForm'
            onSubmit={handleChangePass}
            action='/changePass'
            method="POST"
            className='mainForm'>

            {/* <label htmlFor='username'>Current Password: </label>
            <input id='user' type='text' name='username' placeholder='current password' />
            */}

            <label htmlFor='pass'>New Password: </label>
            <input id='pass' type='password' name='pass' placeholder='new password' />
            <label htmlFor='pass'>Confirm New Password: </label>
            <input id='pass2' type='password' name="pass2" placeholder='retype new password' />
            <p class='is-size-7 is-info'>*Changing your password will automatically sign you out.*</p>
            <input className='formSubmit' type='submit' value='Change Password' />

        </form>
    );
};

const App = () => {

    return (
        <div>
            <h3 className='is-size-3 is-warning has-text-weight-bold'>Settings</h3>
            <ChangePassForm />
            <button className='button has-background-info'><a class='has-text-white' href="/logout">Log out</a></button>
        </div>
    );
};
const init = () => {
    const root = createRoot(document.getElementById('settings'));
    root.render(<App />);
};


window.onload = init;

