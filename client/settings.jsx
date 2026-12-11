/**
 * settings: componen for settings page. contains change password form and logout button
 */
const helper = require('./helper.js');
const React = require('react');
import { createRoot } from 'react-dom/client';

document.querySelector('.errorClose')?.addEventListener('click', () => {
     helper.hideModal('.errorContainer');
});

//called on change pass form submit
const handleChangePass = (e) => {
    e.preventDefault();
     helper.hideModal('.errorContainer');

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

/**
 * ChangePassForm: form for changing a user's password
 * @param {*} props 
 * @returns 
 */
const ChangePassForm = (props) => {
    return (
        <form id='passForm'
            name='passForm'
            onSubmit={handleChangePass}
            action='/changePass'
            method="POST"
             className='is-flex is-flex-direction-column is-justify-content-center is-align-items-center has-background-danger p-3 mainForm'>
           <h3 className='is-size-5 mt-3 mb-5'>Change Password</h3>
            <div class='field'>
            <label class='label has-text-warning'htmlFor='pass'>New Password </label>
            <input class='control'id='pass' type='password' name='pass' placeholder='must be between 8-24 characters' />
            </div>  
             <div class='field'>
            <label class='label has-text-warning'htmlFor='pass'>Confirm New Password </label>
            <input class='control'id='pass2' type='password' name="pass2" placeholder='retype new password' />
            </div>
            <div id='settingsPassContainer'className='is-flex is-flex-direction-column is-justify-content-center'>
            <p class='is-size-7 has-text-link has-text-centered mb-4'>*Changing your password will automatically sign you out!*</p>
            <input className='button has-background-success my-3 formSubmit' type='submit' value='Change Password' />
           </div>
        </form>
    );
};

const App = () => {
    return (
        <div className='is-flex is-flex-direction-column is-justify-content-center is-align-items-center my-3 settingsPg'>
            <h3 className='is-size-1 has-text-primary has-text-weight-bold my-6'>Settings</h3>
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

