import React, { useState } from 'react';

function BorrowPage() {
  // Task 2: State management using useState
  const [memberName, setMemberName] = useState('');
  const [bookTitle, setBookTitle] = useState('');
  const [borrowDate, setBorrowDate] = useState('');
  const [returnDate, setReturnDate] = useState('');

  // Handle form submission (preventing page refresh)
  const handleSubmit = (e) => {
    e.preventDefault();
    alert(`Form submitted!\nMember: ${memberName}\nBook: ${bookTitle}\nBorrow Date: ${borrowDate}\nReturn Date: ${returnDate}`);
  };

  // Mock borrowing records (from Task 1)
  const mockTransactions = [
    {
      id: 'tx-101',
      bookTitle: 'Design Patterns',
      memberName: 'Dhruv Gajera',
      borrowDate: '2026-08-15',
      returnDate: '—',
      status: 'borrowed'
    },
    {
      id: 'tx-102',
      bookTitle: 'Programming JavaScript Applications',
      memberName: 'John Doe',
      borrowDate: '2026-08-01',
      returnDate: '2026-08-10',
      status: 'returned'
    },
    {
      id: 'tx-103',
      bookTitle: 'Clean Code',
      memberName: 'Jane Smith',
      borrowDate: '2026-07-20',
      returnDate: '—',
      status: 'overdue'
    }
  ];

  const tableHeaderStyle = {
    backgroundColor: '#f1f5f9',
    padding: '12px 16px',
    textAlign: 'left',
    fontWeight: '600',
    color: '#475569',
    borderBottom: '1px solid #cbd5e1'
  };

  const tableCellStyle = {
    padding: '12px 16px',
    textAlign: 'left',
    borderBottom: '1px solid #e2e8f0',
    color: '#334155'
  };

  const getStatusBadge = (status) => {
    let bgColor = '#e2e8f0';
    let fgColor = '#475569';
    if (status === 'borrowed') {
      bgColor = '#dbeafe';
      fgColor = '#1d4ed8';
    } else if (status === 'returned') {
      bgColor = '#dcfce7';
      fgColor = '#15803d';
    } else if (status === 'overdue') {
      bgColor = '#fee2e2';
      fgColor = '#b91c1c';
    }

    return (
      <span style={{
        padding: '4px 8px',
        borderRadius: '12px',
        fontSize: '0.8rem',
        fontWeight: '600',
        backgroundColor: bgColor,
        color: fgColor,
        textTransform: 'capitalize'
      }}>
        {status}
      </span>
    );
  };

  const formGroupStyle = {
    marginBottom: '15px',
    display: 'flex',
    flexDirection: 'column'
  };

  const labelStyle = {
    marginBottom: '5px',
    fontSize: '0.9rem',
    fontWeight: '500',
    color: '#475569',
    textAlign: 'left'
  };

  const inputStyle = {
    padding: '8px 12px',
    borderRadius: '4px',
    border: '1px solid #cbd5e1',
    fontSize: '0.95rem'
  };

  return (
    <div>
      <h2 style={{ color: '#1e293b', marginBottom: '10px' }}>Borrowing Records</h2>
      <p style={{ color: '#64748b', margin: '0 0 25px 0' }}>
        Log book borrowings, return transactions, and manage member loans.
      </p>

      {/* Task 2: Borrowing Form */}
      <div style={{
        border: '1px solid #e2e8f0',
        padding: '20px',
        borderRadius: '8px',
        backgroundColor: '#f8fafc',
        marginBottom: '30px'
      }}>
        <h4 style={{ margin: '0 0 20px 0', color: '#1e293b', fontSize: '1.1rem', textAlign: 'left' }}>
          Log New Borrowing Record
        </h4>
        
        <form onSubmit={handleSubmit} style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '15px' }}>
          <div style={formGroupStyle}>
            <label style={labelStyle}>Member Name</label>
            <input 
              type="text" 
              placeholder="Enter member name"
              value={memberName}
              onChange={(e) => setMemberName(e.target.value)}
              style={inputStyle}
              required
            />
          </div>

          <div style={formGroupStyle}>
            <label style={labelStyle}>Book Title</label>
            <input 
              type="text" 
              placeholder="Enter book title"
              value={bookTitle}
              onChange={(e) => setBookTitle(e.target.value)}
              style={inputStyle}
              required
            />
          </div>

          <div style={formGroupStyle}>
            <label style={labelStyle}>Borrow Date</label>
            <input 
              type="date" 
              value={borrowDate}
              onChange={(e) => setBorrowDate(e.target.value)}
              style={inputStyle}
              required
            />
          </div>

          <div style={formGroupStyle}>
            <label style={labelStyle}>Return Date (Optional)</label>
            <input 
              type="date" 
              value={returnDate}
              onChange={(e) => setReturnDate(e.target.value)}
              style={inputStyle}
            />
          </div>

          <div style={{ gridColumn: 'span 2', display: 'flex', justifyContent: 'flex-end', marginTop: '10px' }}>
            <button type="submit" style={{
              padding: '10px 20px',
              borderRadius: '6px',
              backgroundColor: '#3b82f6',
              color: '#ffffff',
              border: 'none',
              fontWeight: '600',
              cursor: 'pointer'
            }}>
              Submit Borrow Record
            </button>
          </div>
        </form>

        {/* Task 2: Live state output display */}
        <div style={{
          marginTop: '20px',
          padding: '15px',
          backgroundColor: '#eff6ff',
          borderLeft: '4px solid #3b82f6',
          borderRadius: '0 4px 4px 0',
          textAlign: 'left'
        }}>
          <h5 style={{ margin: '0 0 10px 0', color: '#1e3a8a', fontSize: '0.95rem' }}>
            Live State Values (Controlled Components Verification):
          </h5>
          <p style={{ margin: '3px 0', fontSize: '0.9rem', fontFamily: 'monospace' }}>
            <strong>memberName:</strong> {memberName || '(empty)'}
          </p>
          <p style={{ margin: '3px 0', fontSize: '0.9rem', fontFamily: 'monospace' }}>
            <strong>bookTitle:</strong> {bookTitle || '(empty)'}
          </p>
          <p style={{ margin: '3px 0', fontSize: '0.9rem', fontFamily: 'monospace' }}>
            <strong>borrowDate:</strong> {borrowDate || '(empty)'}
          </p>
          <p style={{ margin: '3px 0', fontSize: '0.9rem', fontFamily: 'monospace' }}>
            <strong>returnDate:</strong> {returnDate || '(empty)'}
          </p>
        </div>
      </div>

      {/* Transactions Table (from Task 1) */}
      <div style={{ overflowX: 'auto', border: '1px solid #e2e8f0', borderRadius: '8px' }}>
        <table style={{ width: '100%', borderCollapse: 'collapse', backgroundColor: '#ffffff' }}>
          <thead>
            <tr>
              <th style={tableHeaderStyle}>Transaction ID</th>
              <th style={tableHeaderStyle}>Book Title</th>
              <th style={tableHeaderStyle}>Borrower</th>
              <th style={tableHeaderStyle}>Borrow Date</th>
              <th style={tableHeaderStyle}>Return Date</th>
              <th style={tableHeaderStyle}>Status</th>
            </tr>
          </thead>
          <tbody>
            {mockTransactions.map((tx) => (
              <tr key={tx.id}>
                <td style={tableCellStyle}>{tx.id}</td>
                <td style={tableCellStyle}>{tx.bookTitle}</td>
                <td style={tableCellStyle}>{tx.memberName}</td>
                <td style={tableCellStyle}>{tx.borrowDate}</td>
                <td style={tableCellStyle}>{tx.returnDate}</td>
                <td style={tableCellStyle}>{getStatusBadge(tx.status)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default BorrowPage;
