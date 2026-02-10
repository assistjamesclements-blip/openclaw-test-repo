import React, { useState } from 'react';

export default function NameList() {
  const [names, setNames] = useState([]);
  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');

  const handleAddName = () => {
    if (firstName.trim() && lastName.trim()) {
      setNames([...names, { first: firstName, last: lastName }]);
      setFirstName('');
      setLastName('');
    }
  };

  const handleRemove = (index) => {
    setNames(names.filter((_, i) => i !== index));
  };

  return (
    <div style={{ backgroundColor: 'white', padding: '30px', borderRadius: '8px', boxShadow: '0 2px 10px rgba(0,0,0,0.1)', maxWidth: '600px', margin: '50px auto' }}>
      <h1 style={{ textAlign: 'center', color: '#333' }}>Name List</h1>
      
      <div style={{ marginBottom: '20px' }}>
        <input
          type="text"
          placeholder="First Name"
          value={firstName}
          onChange={(e) => setFirstName(e.target.value)}
          style={{
            padding: '10px',
            marginRight: '10px',
            fontSize: '14px',
            borderRadius: '4px',
            border: '1px solid #ddd',
            width: '200px'
          }}
        />
        <input
          type="text"
          placeholder="Last Name"
          value={lastName}
          onChange={(e) => setLastName(e.target.value)}
          style={{
            padding: '10px',
            marginRight: '10px',
            fontSize: '14px',
            borderRadius: '4px',
            border: '1px solid #ddd',
            width: '200px'
          }}
        />
        <button
          onClick={handleAddName}
          style={{
            padding: '10px 20px',
            fontSize: '14px',
            cursor: 'pointer',
            backgroundColor: '#28a745',
            color: 'white',
            border: 'none',
            borderRadius: '4px'
          }}
        >
          Add Name
        </button>
      </div>

      {names.length > 0 ? (
        <ul style={{ listStyle: 'none', padding: 0 }}>
          {names.map((name, index) => (
            <li
              key={index}
              style={{
                padding: '10px',
                marginBottom: '8px',
                backgroundColor: '#f9f9f9',
                borderLeft: '4px solid #007bff',
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center'
              }}
            >
              <span>{name.first} {name.last}</span>
              <button
                onClick={() => handleRemove(index)}
                style={{
                  padding: '5px 10px',
                  backgroundColor: '#dc3545',
                  color: 'white',
                  border: 'none',
                  borderRadius: '3px',
                  cursor: 'pointer',
                  fontSize: '12px'
                }}
              >
                Remove
              </button>
            </li>
          ))}
        </ul>
      ) : (
        <p style={{ textAlign: 'center', color: '#999' }}>No names added yet.</p>
      )}
    </div>
  );
}
