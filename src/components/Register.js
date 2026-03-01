import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

export default function Register() {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const submit = async () => {
    const res = await fetch('/api/public/register', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ username, password }),
    });
    if (res.ok) {
      // store credentials so subsequent API calls include Basic auth
      localStorage.setItem('creds', `${username}:${password}`);
      navigate('/notes');
    } else if (res.status === 401) {
      setError('Username already exists or password incorrect. Please sign in instead.');
    } else {
      setError('Registration failed.');
    }
  };

  return (
    <div className="d-flex vh-100 justify-content-center align-items-center">
      <div className="card p-4" style={{ minWidth: '300px' }}>
        <h3 className="text-center mb-3">Sign Up / Sign In</h3>
        {error && <div className="alert alert-danger">{error}</div>}
        <div className="mb-2">
          <input
            className="form-control"
            placeholder="Username"
            value={username}
            onChange={e=>setUsername(e.target.value)}
          />
        </div>
        <div className="mb-3">
          <input
            type="password"
            className="form-control"
            placeholder="Password"
            value={password}
            onChange={e=>setPassword(e.target.value)}
          />
        </div>
        <button className="btn btn-primary w-100" onClick={submit}>
          Continue
        </button>
        <div className="text-center mt-2">
          <a href="/signin">Already have an account? Sign in</a>
        </div>
      </div>
    </div>
  );
}
