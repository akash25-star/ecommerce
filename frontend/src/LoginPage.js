import React, { useState } from 'react';
import './LoginPage.css';

function LoginPage({ handleLogin, handleRegister }) {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [isRegistering, setIsRegistering] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (isRegistering) {
      const success = await handleRegister(username, password);
      if (success) {
        setIsRegistering(false); // Switch to login form after successful registration
        setUsername('');
        setPassword('');
      }
    } else {
      await handleLogin(username, password);
    }
  };

  return (
    <div className="login-page">
      <div className="login-container">
        <form onSubmit={handleSubmit}>
          <h2>{isRegistering ? 'Create Account' : 'Welcome Back!'}</h2>
          <div className="input-group">
            <label htmlFor="username">Username</label>
            <input
              id="username"
              placeholder="Enter your username"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              required
            />
          </div>
          <div className="input-group">
            <label htmlFor="password">Password</label>
            <input
              id="password"
              placeholder="Enter your password"
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
          </div>
          <button type="submit" className="primary-button">
            {isRegistering ? 'Register' : 'Login'}
          </button>
          <button
            type="button"
            className="secondary-button"
            onClick={() => setIsRegistering(!isRegistering)}
          >
            {isRegistering ? 'Already have an account? Sign In' : "Don't have an account? Sign Up"}
          </button>
        </form>
      </div>
    </div>
  );
}

export default LoginPage;