

const mongoose = require('mongoose');

module.exports = async () => {
  const uri = process.env.DB || 'mongodb://127.0.0.1:27017/auth_demo';
  try {
    await mongoose.connect(uri);
    console.log('✅ Connected to MongoDB');
  } catch (err) {
    console.error('❌ MongoDB connection error:', err.message);
    process.exit(1);
  }
};
