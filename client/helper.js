/* Takes in an error message. Sets the error message up in html, and
   displays it to the user. Will be hidden by other events that could
   end in an error.
*/
const handleError = (message) => {
    document.getElementById('errorMessage').textContent = message;
    //  document.querySelector('.errorContainer').classList.remove('hidden');
    document.querySelector('.errorContainer').classList.add('is-active');
};

/* Sends post requests to the server using fetch. Will look for various
   entries in the response JSON object, and will handle them appropriately.
*/
const sendPost = async (url, data, handler) => {

    const response = await fetch(url, {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
        },
        body: JSON.stringify(data),
    });

    const result = await response.json();
    document.querySelector('.errorContainer').classList.remove('is-active');
    // document.getElementById('postOverlay').classList.add('hidden');
    if (result.redirect) {
        window.location = result.redirect;
    }

    if (result.error) {
        handleError(result.error);
    }

    if (handler) {
        handler(result);
    }
};

const showModal = (selector) => {
    document.querySelector(selector).classList.add('is-active');

}

const hideModal = (selector) => {
    document.querySelector(selector).classList.remove('is-active');
};

const hideError = () => {
    // document.querySelector('.errorContainer').classList.add('hidden');
    document.querySelector('.errorContainer').classList.remove('is-active');

};

module.exports = {
    handleError,
    sendPost,
    hideError,
    showModal,
    hideModal
}