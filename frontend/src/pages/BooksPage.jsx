import React, { useState, useEffect } from 'react';
import BookCard from '../components/BookCard';

function BooksPage() {
  // Task 4: States for API consumption
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  // Task 4: Fetch books from Express API on component mount
  useEffect(() => {
    const fetchBooks = async () => {
      try {
        // Fetch from Express API
        const response = await fetch('http://localhost:5000/api/v1/books');
        
        // Check if response is successful
        if (!response.ok) {
          throw new Error('Failed to fetch books');
        }
        
        const booksData = await response.json();
        
        // Store response in data state and set loading to false
        setData(booksData);
        setLoading(false);
      } catch (err) {
        // Set error message and stop loading state
        setError(err.message || 'Failed to fetch books');
        setLoading(false);
      }
    };

    fetchBooks();
  }, []); // Empty dependency array ensures this runs only once when component mounts

  const gridStyle = {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))',
    gap: '20px',
    padding: '20px 0'
  };

  // Rendering Loading State
  if (loading) {
    return (
      <div style={{ textAlign: 'center', padding: '40px', fontSize: '1.2rem', color: '#64748b' }}>
        Loading books...
      </div>
    );
  }

  // Rendering Error State
  if (error) {
    return (
      <div style={{
        textAlign: 'center',
        padding: '20px',
        backgroundColor: '#fee2e2',
        border: '1px solid #fca5a5',
        borderRadius: '8px',
        color: '#b91c1c',
        margin: '20px 0'
      }}>
        <strong>Error:</strong> {error}
      </div>
    );
  }

  return (
    <div>
      <h2 style={{ color: '#1e293b', marginBottom: '10px' }}>Library Catalog</h2>
      <p style={{ color: '#64748b', margin: '0 0 20px 0' }}>
        Live books catalog fetched directly from the Express API.
      </p>

      {/* Render book cards if data is successfully fetched */}
      {data.length === 0 ? (
        <p style={{ textAlign: 'center', color: '#64748b' }}>No books found in the catalog.</p>
      ) : (
        <div style={gridStyle}>
          {data.map((book) => (
            <BookCard
              key={book.id}
              title={book.title}
              author={book.author}
              category={book.category}
              available={book.available}
            />
          ))}
        </div>
      )}
    </div>
  );
}

export default BooksPage;
