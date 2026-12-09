//First, we will require our helper code into this
// file(which we can do because of webpack), as well as
// the React and ReactDOM / client libraries.We will 

// grab the functions we need out of them
const helper = require('./helper.js');
const React = require('react');
import { createRoot } from 'react-dom/client';

document.querySelector('.errorClose')?.addEventListener('click', () => {
     helper.hideModal('.errorContainer');
});

const handleLogin = (e) => {
    e.preventDefault();
     helper.hideModal('.errorContainer');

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
     helper.hideModal('.errorContainer');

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
           className='is-flex is-flex-direction-column is-justify-content-center is-align-items-center has-background-danger p-3 mainForm'>
            <div className='field'>
                <label className='label'htmlFor='username'>Username: </label>
                <input className='control'id='user' type='text' name='username' placeholder='username' />
            </div>
            <div className='field'>
                <label className='label'htmlFor='pass'>Password: </label>
                <input className='control'id='pass' type='password' name='pass' placeholder='password' />
           </div>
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
             className='is-flex is-flex-direction-column is-justify-content-center is-align-items-center has-background-danger p-3 mainForm'>
           <h3 className='is-size-5'>Change Password</h3>
            <div class='field'>
            <label class='label has-text-warning'htmlFor='pass'>New Password: </label>
            <input class='control'id='pass' type='password' name='pass' placeholder='new password' />
            </div>  
             <div class='field'>
            <label class='label has-text-warning'htmlFor='pass'>Confirm New Password: </label>
            <input class='control'id='pass2' type='password' name="pass2" placeholder='retype new password' />
            </div>
            <div id='settingsPassContainer'className='is-flex is-flex-direction-column is-justify-content-center'>
            <p class='is-size-7 has-text-success has-text-centered'>*Changing your password will automatically sign you out!*</p>
            <input className='button has-background-success my-3 formSubmit' type='submit' value='Change Password' />
           </div>
        </form>
    );
};

const App = () => {

    return (
        <div className='is-flex is-flex-direction-column is-justify-content-center is-align-items-center my-3 settingsPg'>
            <h3 className='is-size-3 is-warning has-text-weight-bold my-3'>Settings</h3>
            <ChangePassForm />
            <button className='button has-background-success my-3'><a class='has-text-white' href="/logout">Log out</a></button>
        </div>
    );
};
const init = () => {
    const root = createRoot(document.getElementById('settings'));
    root.render(<App />);
};


window.onload = init;

