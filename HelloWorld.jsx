import React, { useState } from 'react';

export default function HelloWorld() {
  const [message, setMessage] = useState('');

  const handleClick = () => {
    setMessage('Hello World!');
  };

  return (
    <div style={{ textAlign: 'center', marginTop: '50px' }}>
      <h1>React App</h1>
      <button 
        onClick={handleClick}
        style={{
          padding: '10px 20px',
          fontSize: '16px',
          cursor: 'pointer',
          backgroundColor: '#007bff',
          color: 'white',
          border: 'none',
          borderRadius: '5px'
        }}
      >
        Click Me
      </button>
      {message && <p style={{ marginTop: '20px', fontSize: '24px' }}>{message}</p>}
    </div>
  );
}
