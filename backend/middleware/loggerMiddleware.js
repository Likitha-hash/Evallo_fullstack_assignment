const { logAction } = require('../utils/logger');

function loggerMiddleware(req, res, next) {
  logAction(`HTTP ${req.method} ${req.originalUrl}`);
  next();
}

module.exports = loggerMiddleware;
