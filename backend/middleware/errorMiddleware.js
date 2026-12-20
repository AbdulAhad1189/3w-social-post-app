export function notFound(req, res) {
  res.status(404).json({ message: 'The requested resource was not found.' });
}

export function handleError(error, req, res, next) {
  if (res.headersSent) return next(error);
  if (error?.code === 11000) return res.status(409).json({ message: 'An account with this email already exists.' });
  if (error?.name === 'ValidationError' || error?.name === 'CastError') return res.status(400).json({ message: 'Please check the submitted information.' });
  if (error?.code === 'LIMIT_FILE_SIZE') return res.status(413).json({ message: 'Images must be 5 MB or smaller.' });
  if (error.status && error.status < 500) return res.status(error.status).json({ message: error.message });
  console.error(error);
  res.status(500).json({ message: 'Something went wrong. Please try again.' });
}
