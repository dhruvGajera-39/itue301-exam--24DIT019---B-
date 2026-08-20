const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
require('dotenv').config();

// Import Mongoose Models (for Task 5)
const Book = require('./models/Book');
const Member = require('./models/Member');
const Borrowing = require('./models/Borrowing');

const app = express();
const PORT = process.env.PORT || 5000;

// 1. In-Memory Arrays (kept active for Tasks 3 & 4)
const books = [
  {
    id: '1',
    title: 'Clean Code',
    author: 'Robert C. Martin',
    category: 'Software Engineering',
    available: true
  },
  {
    id: '2',
    title: 'Design Patterns',
    author: 'Erich Gamma, Richard Helm',
    category: 'Computer Science',
    available: false
  },
  {
    id: '3',
    title: 'JavaScript: The Good Parts',
    author: 'Douglas Crockford',
    category: 'Web Development',
    available: true
  }
];

const borrowings = [];

// 2. Global Request Logger Middleware
const requestLogger = (req, res, next) => {
  const timestamp = new Date().toISOString();
  console.log(`[${req.method}] ${req.path} [${timestamp}]`);
  next();
};

// Apply Global Middlewares
app.use(cors());
app.use(express.json());
app.use(requestLogger);

// 3. MongoDB Connection using process.env.MONGO_URI (Task 5)
const mongoURI = process.env.MONGO_URI;

if (!mongoURI) {
  console.error('Error: MONGO_URI is not defined in the environment variables.');
  process.exit(1);
}

mongoose
  .connect(mongoURI)
  .then(() => {
    console.log('Successfully connected to MongoDB.');
  })
  .catch((err) => {
    console.error('MongoDB connection error:', err.message);
  });

// 4. API Endpoints

// GET /api/status (Health Check)
app.get('/api/status', (req, res) => {
  res.json({
    status: 'Running',
    database: mongoose.connection.readyState === 1 ? 'Connected' : 'Disconnected',
    message: 'Library Book Management API is functional!'
  });
});

// GET /api/v1/books (Retrieve in-memory books for Task 4)
app.get('/api/v1/books', (req, res) => {
  res.status(200).json(books);
});

// GET /api/v1/borrowings (Retrieve in-memory borrowings)
app.get('/api/v1/borrowings', (req, res) => {
  res.status(200).json(borrowings);
});

// POST /api/v1/borrowings (Log a new borrowing in-memory)
app.post('/api/v1/borrowings', (req, res) => {
  const { memberName, bookTitle, borrowDate, returnDate } = req.body;

  if (!memberName || !bookTitle || !borrowDate) {
    return res.status(400).json({
      success: false,
      message: 'memberName, bookTitle, and borrowDate are required'
    });
  }

  const newBorrowing = {
    id: `tx-${Date.now()}`,
    memberName,
    bookTitle,
    borrowDate,
    returnDate: returnDate || '—',
    status: 'borrowed'
  };

  borrowings.push(newBorrowing);
  res.status(201).json(newBorrowing);
});

// --- MongoDB + Mongoose Schemas & Validation Endpoints (Task 5) ---

// POST /api/v1/mongo/books (Creates a Book document in MongoDB)
app.post('/api/v1/mongo/books', async (req, res, next) => {
  try {
    const { title, author, category, isbn, available } = req.body;
    
    const newBook = new Book({
      title,
      author,
      category,
      isbn,
      available
    });

    const savedBook = await newBook.save();
    res.status(201).json(savedBook);
  } catch (err) {
    next(err); // Forward to Mongoose-specific global error handler
  }
});

// POST /api/v1/mongo/borrowings (Creates a Borrowing document in MongoDB)
app.post('/api/v1/mongo/borrowings', async (req, res, next) => {
  try {
    const { memberId, bookId, borrowDate, returnDate, status } = req.body;

    const newBorrowing = new Borrowing({
      memberId,
      bookId,
      borrowDate,
      returnDate,
      status
    });

    const savedBorrowing = await newBorrowing.save();
    res.status(201).json(savedBorrowing);
  } catch (err) {
    next(err); // Forward to Mongoose-specific global error handler
  }
});

// 5. Global Error-Handling Middleware (Must be registered last)
app.use((err, req, res, next) => {
  // Capture Mongoose validation errors
  if (err.name === 'ValidationError') {
    const messages = Object.values(err.errors).map((val) => val.message);
    return res.status(400).json({
      success: false,
      message: 'Validation failed',
      errors: messages
    });
  }

  // Capture duplicate key error (code 11000 - unique constraints like isbn)
  if (err.code === 11000) {
    const field = Object.keys(err.keyValue)[0];
    return res.status(400).json({
      success: false,
      message: 'Validation failed',
      errors: [`The field \`${field}\` must be unique.`]
    });
  }

  // Capture CastError (invalid ObjectId format)
  if (err.name === 'CastError') {
    return res.status(400).json({
      success: false,
      message: 'Validation failed',
      errors: [`Invalid format for field \`${err.path}\``]
    });
  }

  // Handle other unexpected server errors
  console.error('Logged Error Stack:', err.stack);
  res.status(500).json({
    success: false,
    message: 'Internal Server Error'
  });
});

// Start Server
app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
