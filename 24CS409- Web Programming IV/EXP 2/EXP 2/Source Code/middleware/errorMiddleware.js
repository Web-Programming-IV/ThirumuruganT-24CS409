const notFound = (req, res) => res.status(404).json({ success: false, message: `Route not found: ${req.originalUrl}` });

// eslint-disable-next-line no-unused-vars
function errorHandler(err, _req, res, _next) {
  let status = err.status || 500;
  let message = err.message;
  if (err.code === 11000) { status = 409; message = 'That record already exists.'; }
  else if (err.name === 'ValidationError') status = 422;
  else if (err.name === 'CastError') { status = 400; message = `Invalid ${err.path}.`; }
  if (status === 500) { console.error(err); message = 'Something went wrong.'; }
  res.status(status).json({ success: false, message });
}

module.exports = { notFound, errorHandler };
