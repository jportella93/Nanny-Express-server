const errorHandler = async (ctx, next) => {
  try {
    await next();
  } catch (error) {
    // Centralized error mapping (safe for demo deployments).
    const status = error.status || error.statusCode || 500;
    ctx.status = status;
    ctx.body = {
      error:
        (error.expose || status < 500 || process.env.NODE_ENV !== 'production')
          ? (error.message || 'Error')
          : 'Internal Server Error',
    };

    if (process.env.NODE_ENV !== 'test') {
      // eslint-disable-next-line no-console
      console.error(error);
    }
  }
}

module.exports = errorHandler;