/* eslint-disable no-unused-vars */

// 404 for unmatched routes
function notFound(req, res, next) {
  res.status(404).json({ error: `Not found: ${req.method} ${req.originalUrl}` });
}

// Central error handler. Multer and other errors surface here.
function errorHandler(err, req, res, next) {
  const status = err.status || err.statusCode || 500;
  if (status >= 500) {
    console.error('[error]', err);
  }
  res.status(status).json({ error: err.message || 'Server error.' });
}

module.exports = { notFound, errorHandler };
