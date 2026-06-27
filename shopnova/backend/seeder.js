const mongoose = require('mongoose');
const dotenv = require('dotenv');
const Product = require('./models/Product');

dotenv.config();

const products = [
  {
    name: 'Wireless Noise-Cancelling Headphones',
    description: 'Experience premium sound quality with industry-leading noise cancellation.',
    price: 299.99,
    image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80',
    category: 'Electronics',
    stock: 50,
  },
  {
    name: 'Minimalist Smartwatch',
    description: 'Track your fitness, heart rate, and notifications in style.',
    price: 199.50,
    image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80',
    category: 'Wearables',
    stock: 120,
  },
  {
    name: 'Ergonomic Office Chair',
    description: 'Comfortable, adjustable chair designed for long hours of work or gaming.',
    price: 349.00,
    image: 'https://images.unsplash.com/photo-1505843490538-5133c6c7d0e1?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80',
    category: 'Furniture',
    stock: 25,
  },
  {
    name: '4K Ultra HD Action Camera',
    description: 'Capture your adventures in stunning detail, waterproof up to 30m.',
    price: 149.99,
    image: 'https://images.unsplash.com/photo-1526170375885-4d8ecf77b99f?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80',
    category: 'Cameras',
    stock: 75,
  },
];

mongoose
  .connect(process.env.MONGO_URI || 'mongodb://localhost:27017/shopnova')
  .then(async () => {
    console.log('MongoDB Connected. Seeding data...');
    await Product.deleteMany(); // Clear existing products
    await Product.insertMany(products);
    console.log('Products seeded successfully!');
    process.exit();
  })
  .catch((err) => {
    console.error(`Error: ${err.message}`);
    process.exit(1);
  });
