/**
 * login: component for login/signup page. can toggle between login form and signup form on link click
 */
const helper = require('./helper.js');
const React = require('react');
const { useState } = React;
import { createRoot } from 'react-dom/client';

document.querySelector('.errorClose')?.addEventListener('click', () => {
    helper.hideModal('.errorContainer');
});

//called on form submit, logs user in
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

//called on form submit, signs user up and logs them in
const handleSignup = (e) => {
    e.preventDefault();
    helper.hideModal('.errorContainer');

    const username = e.target.querySelector("#user").value;
    const pass = e.target.querySelector("#pass").value;
    const pass2 = e.target.querySelector("#pass2").value;

    if (!username || !pass || !pass2) {
        helper.handleError('All fields are required!');
        return false;
    }

    if (pass !== pass2) {
        helper.handleError('Passwords do not match!');
        return false;
    }

    helper.sendPost(e.target.action, { username, pass, pass2 });
    return false;
}

/**
 * LoginWindow: displays form for logging in
 * @param {*} props 
 * @returns 
 */
const LoginWindow = (props) => {
    return (
        <form id='loginForm'

            name='loginForm'
            onSubmit={handleLogin}
            action='/login'
            method="POST"
            className='is-flex is-flex-direction-column is-justify-content-center is-align-items-center has-background-danger p-3 mainForm'>
            <h2 className='is-size-3 has-text-weight-bold has-text-warning p-3'>Login</h2>
            <p className='mb-3'>Don't have an account? <button id='signupButton' onClick={props.setLoginFalse} className='navlink has-text-link is-underlined'>Sign Up</button></p>
            <div className='field'>
                <label className='label has-text-warning' htmlFor='username'>Username </label>
                <input className='control' id='user' type='text' name='username' placeholder='username' />
            </div>
            <div className='field'>
                <label className='label has-text-warning' htmlFor='pass'>Password </label>
                <input className='control' id='pass' type='password' name='pass' placeholder='password' />
            </div>
            <input className='formSubmit button has-background-success m-3' type='submit' value='Sign in' />
        </form>
    );
};

const SignupWindow = (props) => {
    return (
        <form id='signupForm'
            name='signupForm'
            onSubmit={handleSignup}
            action='/signup'
            method="POST"
            className='is-flex is-flex-direction-column is-justify-content-center is-align-items-center has-background-danger p-3 mainForm'>
            <h2 className='is-size-3 has-text-weight-bold has-text-warning p-3'>Sign Up</h2>
            <p className='mb-3'>Already have an account? <button id='loginButton' onClick={props.setLoginTrue} className='navlink has-text-link is-underlined'>Log In</button></p>

            <div className='field'>
                <label className='label has-text-warning' htmlFor='username'>Username </label>
                <input className='control' id='user' type='text' name='username' placeholder='must be between 3-24 characters' />
            </div>
            <div className='field'>
                <label className='label has-text-warning' htmlFor='pass'>Password </label>
                <input className='control' id='pass' type='password' name='pass'  placeholder='must be between 8-24 characters'  />
            </div>
            <div className='field'>
                <label className='label has-text-warning' htmlFor='pass'>Confirm Password </label>
                <input className='control' id='pass2' type='password' name="pass2" placeholder='retype password' />
            </div>
            <input className='formSubmit button has-background-success m-3' type='submit' value='Sign up' />
        </form>
    );
};

/**
 * Windows: controls toggle between login and signup windows
 * @param {*} props 
 * @returns 
 */
const Windows = (props) => {
    const [isLogin, setIsLogin] = useState(true);

    return (<>
        {isLogin ? <LoginWindow
            isLogin={isLogin}
            setLoginFalse={() => setIsLogin(false)} />
            : <SignupWindow
                isLogin={isLogin}
                setLoginTrue={() => setIsLogin(true)} />}

    </>);
};

const App = () => {
    return (
        <div className='is-flex is-flex-direction-column is-justify-content-center loginPg'>
            <div className='is-flex is-flex-direction-column is-justify-content-center'>
                <h1 className='has-text-info has-text-centered'>Harmonize</h1>
                <h4 className='has-text-primary has-text-centered'>What's your tune?</h4>
            </div>
            <Windows />
        </div>
    );
}

const init = () => {

    const root = createRoot(document.getElementById('content'));
    root.render(<App />);
};

window.onload = init;

