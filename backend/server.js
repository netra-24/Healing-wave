require('dotenv').config({ path: './.env' }); // Explicit path
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');

const app = express();

// Debugging - remove after it works
console.log('MONGODB_URI:', process.env.MONGODB_URI);

// Middleware
app.use(cors());
app.use(express.json());

// Database connection with fallback
mongoose.connect(process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/healing-wave')
  .then(() => console.log('Connected to MongoDB'))
  .catch(err => console.error('MongoDB connection error:', err));

// Basic route
app.get('/', (req, res) => {
  res.send('Healing Wave Backend');
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});