const Koa = require('koa');
const bodyParser = require('koa-bodyparser');
const cors = require('@koa/cors');
const logger = require('koa-logger');

require('dotenv').config({ quiet: true });

require('./databases/db');
const errorHandler = require('./middlewares/errorHandler');
const router = require('./routes');

const app = new Koa();

app
.use(logger())
.use(cors({
  origin: (ctx) => {
    const allowed = (process.env.CORS_ORIGIN || '')
      .split(',')
      .map((s) => s.trim())
      .filter(Boolean);

    // If not configured, allow all origins (demo/portfolio default).
    if (allowed.length === 0) return '*';

    const requestOrigin = ctx.get('Origin');
    if (requestOrigin && allowed.includes(requestOrigin)) return requestOrigin;
    return undefined;
  },
}))
.use(bodyParser())
.use(errorHandler)
.use(router.routes())
.use(router.allowedMethods());

const port = Number(process.env.PORT) || 8080;
app.listen(port, () => {
  console.log(`Nanny-Express-server listening on port ${port}`);
});
