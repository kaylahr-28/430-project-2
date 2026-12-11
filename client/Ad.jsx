const React = require('react');

/**
 * Ad: component for ad placeholders
 * @returns 
 */
const Ad = () => {
    return (
        <div className='is-flex has-background-primary is-justify-content-center is-align-items-center adContainer'><h3 className='is-size-4'>Ad Placeholder</h3></div>
    );
}

module.exports = {
    Ad,
}