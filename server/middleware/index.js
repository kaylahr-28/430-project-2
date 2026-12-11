const requiresLogin = (req, res, next) => {
    if (!req.session.account) {
        return res.redirect('/');
    }
    return next();
}

const requiresLogout = (req, res, next) => {
    if (req.session.account) {
        return res.redirect('/maker');
    }
    return next();
}

//redirects user appropriately after reaching a notfound page
const notFoundRequire =(req,res)=>{
    if (req.session.account) {
        return res.redirect('/maker');
    } else {
        return res.redirect('/');
    }    
}

const requiresSecure = (req, res, next) => {
    if (req.headers['x-forwarded-proto'] !== 'https') {
        return res.redirect(`https://${req.hostname}${req.url}`);
    }
    return next();
}

const bypassSecure = (req, res, next) => {
    next();
}

module.exports.requiresLogin = requiresLogin;
module.exports.requiresLogout = requiresLogout;
module.exports.notFoundRequire = notFoundRequire;

if (process.env.NODE_ENV === 'production') {
    module.exports.requiresSecure = requiresSecure;
} else {
    module.exports.requiresSecure = bypassSecure;
}