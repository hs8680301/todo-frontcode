import React, { useState } from 'react';
import LoginForm from './components/loginform';
import TodoApp from './components/Todoapp';

const App: React.FC = () => {
  const [token, setToken] = useState<string | null>(localStorage.getItem('token'));

  const handleLoginSuccess = (token: string) => {
    localStorage.setItem('token', token);
    setToken(token);
  };

  const handleLogout = () => {
    localStorage.removeItem('token');
    setToken(null);
  };

  return (
    <div style={{
      fontFamily: 'Arial, sans-serif',
      backgroundColor: '#f4f4f4',
      display: 'flex',
      justifyContent: 'center',
      alignItems: 'center',
      minHeight: '100vh',
    }}>
      <div style={{
        backgroundColor: 'white',
        padding: '40px',
        borderRadius: '10px',
        boxShadow: '0 4px 12px rgba(0, 0, 0, 0.1)',
        width: '100%',
        maxWidth: '500px',
        textAlign: 'center',
      }}>
        {token && (
          <button onClick={handleLogout} style={{
            float: 'right',
            margin: '0',
            backgroundColor: '#dc3545',
            color: 'white',
            border: 'none',
            padding: '8px 15px',
            borderRadius: '5px',
            cursor: 'pointer',
            fontWeight: 'bold',
          }}>
            Logout
          </button>
        )}
        {!token ? (
          <LoginForm onLoginSuccess={handleLoginSuccess} />
        ) : (
          <TodoApp token={token} />
        )}
      </div>
    </div>
  );
};

export default App;