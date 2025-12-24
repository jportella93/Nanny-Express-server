const mongoose = require('mongoose');
const mongodbURI = process.env.MONGODB_URI || 'mongodb://localhost/nanny-express';

// Mongoose connection (supports MongoDB Atlas connection strings)
(async () => {
  try {
    await mongoose.connect(mongodbURI);
  } catch (err) {
    // eslint-disable-next-line no-console
    console.error('MongoDB connection error:', err);
    console.error(
      'Tip: set a valid MONGODB_URI (e.g. MongoDB Atlas) in your environment.'
    );
    process.exit(1);
  }
})();

const db = mongoose.connection;
db.on('error', console.error.bind(console, 'connection error'))
db.once('open', () => {
  console.log(`Mongodb connected at ${mongodbURI}`)
})

module.exports = db;