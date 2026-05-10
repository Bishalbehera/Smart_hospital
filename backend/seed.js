const mongoose = require('mongoose');
const User = require('./models/User');
require('dotenv').config();

const seedUser = async () => {
  const MONGO_URI = process.env.MONGO_URI || 'mongodb://localhost:27017/hospital-management';
  await mongoose.connect(MONGO_URI);
  
  const userExists = await User.findOne({ email: 'test@test.com' });
  if (!userExists) {
    await User.create({
      name: 'Test Patient',
      email: 'test@test.com',
      password: 'password123',
      role: 'patient',
      is2FAEnabled: false
    });
    console.log('Test user created');
  } else {
    console.log('Test user already exists');
  }
  process.exit();
};

seedUser();
