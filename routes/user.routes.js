const Router = require('@koa/router');

const controllers = require('../controllers/user.controllers');

const router = new Router();

router
  .post('/', controllers.postUser)
  .put('/', controllers.putUser)

module.exports = router;
