import React from 'react';

function BookCard({ title, author, category, available }) {
  // Inline style objects for clean, self-contained visual styling
  const cardStyle = {
    border: '1px solid #e2e8f0',
    borderRadius: '8px',
    padding: '16px',
    backgroundColor: '#ffffff',
    boxShadow: '0 2px 4px rgba(0, 0, 0, 0.05)',
    textAlign: 'left',
    display: 'flex',
    flexDirection: 'column',
    justifyContent: 'space-between',
    height: '100%'
  };

  const availabilityBadgeStyle = {
    display: 'inline-block',
    padding: '4px 8px',
    borderRadius: '4px',
    fontSize: '0.85rem',
    fontWeight: '600',
    color: '#ffffff',
    backgroundColor: available ? '#10b981' : '#ef4444' // Green if available, red if not
  };

  return (
    <div style={cardStyle}>
      <div>
        <h3 style={{ margin: '0 0 8px 0', color: '#1e293b', fontSize: '1.2rem' }}>{title}</h3>
        <p style={{ margin: '4px 0', color: '#475569' }}>
          <strong>Author:</strong> {author}
        </p>
        <p style={{ margin: '4px 0', color: '#475569' }}>
          <strong>Category:</strong> {category}
        </p>
      </div>
      <div style={{ marginTop: '12px' }}>
        <span style={availabilityBadgeStyle}>
          {available ? 'Available' : 'Not Available'}
        </span>
      </div>
    </div>
  );
}

export default BookCard;
