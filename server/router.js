const controllers = require('./controllers');
const mid = require('./middleware');

const router = (app) => {
    app.get('/getPosts', mid.requiresLogin, controllers.Post.getPosts);
    app.get('/login', mid.requiresSecure, mid.requiresLogout, controllers.Account.loginPage);
    app.post('/login', mid.requiresSecure, mid.requiresLogout, controllers.Account.login);

    app.post('/signup', mid.requiresSecure, mid.requiresLogout, controllers.Account.signup);

    app.get('/logout', mid.requiresLogin, controllers.Account.logout);

    app.get('/maker', mid.requiresLogin, controllers.Post.makerPage);
    app.post('/maker', mid.requiresLogin, controllers.Post.makePost);

    app.get('/users', mid.requiresLogin, controllers.Account.usersPage);
    app.get('/getUsers', mid.requiresLogin, controllers.Account.getUsers)
    app.get('/getSelf', mid.requiresLogin, controllers.Account.getSelf)

    app.get('/feed', mid.requiresLogin, controllers.Post.feedPage);
    app.get('/getFeed', mid.requiresLogin, controllers.Post.getFeed);


    app.post('/controlFollow', mid.requiresLogin, controllers.Account.controlFollow);
    app.get('/checkFollow/:targetId', mid.requiresLogin, controllers.Account.checkFollow);

    app.get('/settings', mid.requiresLogin, controllers.Account.settingsPage);
    app.post('/changePass', mid.requiresLogin, controllers.Account.changePass);


    app.get('/', mid.requiresSecure, mid.requiresLogout, controllers.Account.loginPage);
    app.get('/notFound', mid.requiresLogin, controllers.Account.notFoundPage);
    app.get('/goBack', mid.notFoundRequire,controllers.Account.goBack);
    app.get('/*wild', controllers.Account.notFoundPage);


};

module.exports = router;