import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import HomePage from './pages/HomePage';
import BooksPage from './pages/BooksPage';
import BorrowPage from './pages/BorrowPage';
import './App.css';

function App() {
  return (
    <Router>
      <div className="app-container">
        <header>
          <h1 style={{ marginBottom: '10px' }}>📚 Library Management System</h1>
          <p style={{ margin: '0 0 20px 0', color: '#64748b' }}>
            ITUE301 Advanced Web Development Frameworks Practical Exam
          </p>
        </header>

        {/* Task 2: Router Navigation Bar */}
        <Navbar />

        {/* Task 2: Route Viewport */}
        <main style={{ marginTop: '20px' }}>
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/books" element={<BooksPage />} />
            <Route path="/borrow" element={<BorrowPage />} />
          </Routes>
        </main>
      </div>
    </Router>
  );
}

export default App;
