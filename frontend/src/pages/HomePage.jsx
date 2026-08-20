import React from 'react';

function HomePage() {
  const containerStyle = {
    padding: '20px',
    textAlign: 'center'
  };

  const bannerStyle = {
    background: 'linear-gradient(135deg, #3b82f6 0%, #1d4ed8 100%)',
    color: '#ffffff',
    padding: '40px 20px',
    borderRadius: '8px',
    marginBottom: '30px'
  };

  const statsGridStyle = {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
    gap: '20px',
    marginTop: '20px'
  };

  const statCardStyle = {
    border: '1px solid #e2e8f0',
    padding: '20px',
    borderRadius: '8px',
    backgroundColor: '#f8fafc',
    boxShadow: '0 1px 3px rgba(0,0,0,0.05)'
  };

  return (
    <div style={containerStyle}>
      <div style={bannerStyle}>
        <h2 style={{ margin: '0 0 10px 0' }}>Welcome to the Library Portal</h2>
        <p style={{ margin: 0, opacity: 0.9 }}>
          Manage books, library members, and borrowing logs seamlessly.
        </p>
      </div>

      <h3>Quick Statistics</h3>
      <div style={statsGridStyle}>
        <div style={statCardStyle}>
          <h4 style={{ margin: '0 0 5px 0', color: '#64748b' }}>Total Books</h4>
          <p style={{ margin: 0, fontSize: '2rem', fontWeight: 'bold', color: '#1e293b' }}>5</p>
        </div>
        <div style={statCardStyle}>
          <h4 style={{ margin: '0 0 5px 0', color: '#64748b' }}>Active Members</h4>
          <p style={{ margin: 0, fontSize: '2rem', fontWeight: 'bold', color: '#1e293b' }}>3</p>
        </div>
        <div style={statCardStyle}>
          <h4 style={{ margin: '0 0 5px 0', color: '#64748b' }}>Books Borrowed</h4>
          <p style={{ margin: 0, fontSize: '2rem', fontWeight: 'bold', color: '#1e293b' }}>2</p>
        </div>
      </div>
    </div>
  );
}

export default HomePage;
