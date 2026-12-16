import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

function Navbar() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  if (!user) return null;

  return (
    <header className="border-b border-line py-4 mb-8">
      <div className="max-w-3xl mx-auto px-4 flex justify-between items-center">
        <Link to="/" className="text-ink text-2xl font-display font-bold">Reading Room</Link>
        <nav className="flex items-center gap-4 text-sm">
          <Link to="/" className="text-ink hover:text-moss-deep transition">All Posts</Link>
          <Link to="/posts/new" className="text-ink hover:text-moss-deep transition">New Post</Link>
          <span className="text-ink-faint">by {user.username}</span>
          <button onClick={handleLogout} className="px-3 py-1 text-sm rounded border border-line hover:bg-line transition">Sign Out</button>
        </nav>
      </div>
    </header>
  );
}

export default Navbar;