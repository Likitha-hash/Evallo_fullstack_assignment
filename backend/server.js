const path = require('path');
const express = require('express');
const cors = require('cors');
const routes = require('./routes');
const { sequelize } = require('./models');
const loggerMiddleware = require('./middleware/loggerMiddleware');
require('dotenv').config({ path: path.join(__dirname, 'config', '.env') });

const app = express();
app.use(cors());
app.use(express.json());
app.use(loggerMiddleware);

// API routes
app.use('/api', routes);

// DB sync and start
const PORT = process.env.PORT || 4000;

sequelize.sync().then(() => {
  app.listen(PORT, () => {
    console.log(`Backend running on port ${PORT}`);
  });
});
