const mongoose = require('mongoose');

async function testConnection() {
  try {
    await mongoose.connect('mongodb://localhost:27017/family-budget-system', {
      useNewUrlParser: true,
      useUnifiedTopology: true,
    });
    console.log('✅ MongoDB connection successful!');
    console.log('Database: family-budget-system');
    console.log('Connection URL: mongodb://localhost:27017');
    await mongoose.disconnect();
    process.exit(0);
  } catch (error) {
    console.log('❌ MongoDB connection failed!');
    console.log('Error:', error.message);
    console.log('\nPlease make sure MongoDB is running on localhost:27017');
    console.log('To start MongoDB:');
    console.log('  - Ubuntu/Debian: sudo systemctl start mongod');
    console.log('  - macOS: brew services start mongodb-community');
    console.log('  - Windows: net start MongoDB');
    process.exit(1);
  }
}

testConnection();
