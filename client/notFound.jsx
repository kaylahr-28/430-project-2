/**
 * notFound: component for notFound page. redirects user to maker (if logged in) or login (if logged out)
 */
const helper = require('./helper.js');
const React = require('react');

import { createRoot } from 'react-dom/client';


document.querySelector('.errorClose')?.addEventListener('click', () => {
     helper.hideModal('.errorContainer');
});

const App = () => {
    return (
        <div className='is-flex is-flex-direction-column is-justify-content-center is-align-items-center my-3 notFoundPg'>
            <h1 className='is-size-1 has-text-primary has-text-weight-bold mt-6 mb-3'>Not Found</h1>
            <h4 className='has-text-primary mb-6'>The page you are looking for does not exist!</h4>
            <button className='button has-background-success my-3'><a className='has-text-primary'href='/goBack'>Back</a></button>
        </div>
    );
};

const init = () => {
    const root = createRoot(document.getElementById('notFound'));
    root.render(<App />);
};

window.onload = init;

