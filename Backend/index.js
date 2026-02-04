require('dotenv').config();
const express = require('express');
const path = require('path');
const cors = require('cors');
const connectDB = require('./config/db');

const app = express();

// Connect DB
connectDB();

// Middlewares
app.use(cors());
app.use(express.json()); // body parser

// Serve uploads folder statically
app.use('/uploads', express.static(path.join(__dirname, 'uploads')));

// Routes
app.use('/api/auth', require('./routes/auth'));
app.use('/api/photos', require('./routes/photos'));

// Basic root route
app.get('/', (req, res) => res.send('Photo Gallery Backend is running'));

// Start server
const PORT = process.env.PORT || 5000;
console.log("Auth routes loaded");
app.listen(PORT, () => console.log(`Server started on port ${PORT}`));
