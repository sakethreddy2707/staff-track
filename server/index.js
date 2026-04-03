require('dotenv').config();
const app = require('./app');
const connectDB = require('./config/db');
const logger = require('./config/logger');

const PORT = process.env.PORT || 5000;
const start = async () => {
  await connectDB();
  app.listen(PORT, () => logger.info(`Staff-Track server running on port ${PORT}`));
};
start().catch(err => { logger.error('Failed to start:', err); process.exit(1); });
