const mongoose = require('mongoose');
const User = require('./models/User');

mongoose.connect('mongodb://localhost:27017/shopnova').then(async () => {
  const admin = await User.findOne({ email: 'admin@shopnova.com' });
  if (!admin) {
    await User.create({
      username: 'Nova Admin',
      email: 'admin@shopnova.com',
      password: 'admin123',
      isAdmin: true
    });
    console.log('Admin user created successfully!');
  } else {
    // Force password update just in case it was corrupted
    admin.password = 'admin123';
    await admin.save();
    console.log('Admin user already exists. Password reset to "admin123"');
  }
  process.exit(0);
}).catch(err => {
  console.error(err);
  process.exit(1);
});
