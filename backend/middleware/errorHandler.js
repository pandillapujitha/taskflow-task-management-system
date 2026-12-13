export function notFound(req, res) {
  res.status(404).json({ success: false, message: `Route not found: ${req.method} ${req.originalUrl}` });
}

// Express 5 sends errors from async functions here automatically
export function errorHandler(error, req, res, next) {
  let status = error.status || 500;
  let message = error.message;

  if (error.type === 'entity.parse.failed') message = 'Request body is not valid JSON';
  if (error.name === 'ValidationError' || error.name === 'CastError') status = 400;
  if (status === 500) {
    console.error(error);
    message = 'Something went wrong on the server';
  }
  res.status(status).json({ success: false, message });
}
