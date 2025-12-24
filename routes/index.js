'use strict';

const Router = require('@koa/router');

const userRoutes = require('./user.routes');
const nanniesRoutes = require('./nannies.routes');

const router = new Router();

router
  .get('/', (ctx) => {
    ctx.body = { name: 'nanny-express-server', status: 'ok' };
  })
  .get('/health', (ctx) => {
    ctx.body = { ok: true };
  })
  .use('/user', userRoutes.routes())
  .use('/nannies', nanniesRoutes.routes())

module.exports = router;
