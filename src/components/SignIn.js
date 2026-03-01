import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

export default function SignIn() {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const navigate = useNavigate();
  const [error, setError] = useState('');

  const submit = async () => {
    const creds = `${username}:${password}`;
    // try to fetch notes to verify credentials
    const res = await fetch('/api/notes', {
      headers: { Authorization: 'Basic ' + btoa(creds) },
    });
    if (res.ok) {
      localStorage.setItem('creds', creds);
      navigate('/notes');
    } else if (res.status === 401) {
      setError('Username or password incorrect');
    } else {
      setError('Unexpected error');
    }
  };

  return (
    <div className="d-flex vh-100 justify-content-center align-items-center">
      <div className="card p-4" style={{ minWidth: '300px' }}>
        <h3 className="text-center mb-3">Sign In</h3>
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
          Sign in
        </button>
        <div className="text-center mt-2">
          <a href="/">Need an account? Register</a>
        </div>
      </div>
    </div>
  );
}