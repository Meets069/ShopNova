const express = require('express');
const cors = require('cors');
const mongoose = require('mongoose');
require('dotenv').config();

const authRoutes = require('./routes/auth').router;
const orderRoutes = require('./routes/orders');
const productRoutes = require('./routes/products');

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors({
  origin: 'http://localhost:3000', // React default port
  credentials: true
}));
app.use(express.json());

// Routes
app.use('/api/auth', authRoutes);
app.use('/api/orders', orderRoutes);
app.use('/api/products', productRoutes);

// Base route
app.get('/', (req, res) => {
  res.send('Shop Nova API is running...');
});

// Database connection
mongoose
  .connect(process.env.MONGO_URI || 'mongodb://localhost:27017/shopnova')
  .then(() => {
    console.log('Successfully connected to MongoDB Database');
    
    // Ensure admin user exists
    const User = require('./models/User');
    User.findOne({ email: 'admin@shopnova.com' }).then(async (admin) => {
      if (!admin) {
        await User.create({
          username: 'Nova Admin',
          email: 'admin@shopnova.com',
          password: 'admin123', // Will be hashed by pre-save hook
          isAdmin: true
        });
        console.log('Admin user created successfully');
      }
    });

    // Start Server
    app.listen(PORT, () => {
      console.log(`Server is running on port ${PORT}`);
    });
  })
  .catch((err) => {
    console.error('Database connection failed:', err.message);
    process.exit(1);
  });
