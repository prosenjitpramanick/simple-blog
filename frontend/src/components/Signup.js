import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

function Signup() {
  const { signup } = useAuth();
  const [email, setEmail] = useState('');
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    try {
      await signup(email, username, password);
      navigate('/');
    } catch (err) {
      setError(err.response?.data?.detail || 'Sign up failed');
    }
  };

  return (
    <div className="max-w-md mx-auto">
      <h1 className="text-3xl font-display font-bold mb-6 text-center">Join the Reading Room</h1>
      {error && <div className="mb-4 p-3 bg-clay/10 text-clay-deep rounded">{error}</div>}
      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label htmlFor="email" className="text-sm text-ink-soft mb-1 block">Email</label>
          <input id="email" type="email" value={email} onChange={(e) => setEmail(e.target.value)} required className="w-full px-3 py-2 border border-line rounded focus:outline-none focus:ring-2 focus:ring-moss" />
        </div>
        <div>
          <label htmlFor="username" className="text-sm text-ink-soft mb-1 block">Username</label>
          <input id="username" type="text" value={username} onChange={(e) => setUsername(e.target.value)} required className="w-full px-3 py-2 border border-line rounded focus:outline-none focus:ring-2 focus:ring-moss" />
        </div>
        <div>
          <label htmlFor="password" className="text-sm text-ink-soft mb-1 block">Password</label>
          <input id="password" type="password" value={password} onChange={(e) => setPassword(e.target.value)} required className="w-full px-3 py-2 border border-line rounded focus:outline-none focus:ring-2 focus:ring-moss" />
        </div>
        <button type="submit" className="w-full py-2 px-4 text-sm font-medium rounded text-white bg-moss-deep hover:bg-moss transition">Create account</button>
      </form>
      <p className="mt-6 text-center text-sm text-ink-faint">
        Already have an account? <Link to="/login" className="text-moss-deep hover:underline">Sign in</Link>
      </p>
    </div>
  );
}

export default Signup;