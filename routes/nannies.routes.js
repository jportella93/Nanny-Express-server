const Router = require('@koa/router');

const controllers = require('../controllers/nanny.controllers');

const router = new Router();

router
  .put('/', controllers.putNannies);

module.exports = router;
