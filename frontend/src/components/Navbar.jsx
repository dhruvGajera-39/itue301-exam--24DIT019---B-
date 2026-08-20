import React from 'react';
import { Link } from 'react-router-dom';

function Navbar() {
  const navStyle = {
    display: 'flex',
    justifyContent: 'center',
    gap: '20px',
    padding: '15px',
    backgroundColor: '#f1f5f9',
    borderRadius: '8px',
    marginBottom: '30px',
    boxShadow: '0 1px 3px rgba(0,0,0,0.05)'
  };

  const linkStyle = {
    textDecoration: 'none',
    color: '#475569',
    fontWeight: '600',
    fontSize: '1rem',
    padding: '8px 16px',
    borderRadius: '4px',
    transition: 'background-color 0.2s, color 0.2s'
  };

  return (
    <nav style={navStyle}>
      <Link to="/" style={linkStyle}>Home</Link>
      <Link to="/books" style={linkStyle}>Books</Link>
      <Link to="/borrow" style={linkStyle}>Borrow</Link>
    </nav>
  );
}

export default Navbar;
