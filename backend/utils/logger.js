const path = require('path');
const winston = require('winston');

const logger = winston.createLogger({
  level: 'info',
  format: winston.format.printf(({ level, message }) => {
    return `${new Date().toISOString()} [${level}]: ${message}`;
  }),
  transports: [
    new winston.transports.File({
      filename: path.join(__dirname, '..', 'logs', 'logs.txt')
    })
  ]
});

function logAction(message) {
  logger.info(message);
}

module.exports = { logger, logAction };
