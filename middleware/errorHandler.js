function errorHandler(err, req, res, next) {
  console.error(err.stack);

  if (err.name === 'UnauthorizedError' || err.status === 401) {
    return res.status(401).json({ errorMessage: err.message || 'Unauthorized.' });
  }

  if (err.status >= 400 && err.status < 500) {
    return res.status(err.status).json({ errorMessage: err.message });
  }

  res.status(500).json({ errorMessage: 'Internal server error.' });
}

module.exports = errorHandler;
