import React from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider, useAuth } from './context/AuthContext';
import Login from './components/Login';
import Signup from './components/Signup';
import PostList from './components/PostList';
import PostDetail from './components/PostDetail';
import CreatePost from './components/CreatePost';
import EditPost from './components/EditPost';
import CategoryPosts from './components/CategoryPosts';
import Navbar from './components/Navbar';
import Breadcrumbs from './components/Breadcrumbs';

function PrivateRoute({ children }) {
  const { user, loading } = useAuth();
  if (loading) return <div className="min-h-screen flex items-center justify-center bg-paper"><div className="animate-spin w-8 h-8 border-2 border-moss border-t-transparent rounded-full"></div></div>;
  return user ? children : <Navigate to="/login" />;
}

function PublicRoute({ children }) {
  const { user, loading } = useAuth();
  if (loading) return <div className="min-h-screen flex items-center justify-center bg-paper"><div className="animate-spin w-8 h-8 border-2 border-moss border-t-transparent rounded-full"></div></div>;
  return user ? <Navigate to="/" /> : children;
}

function AppRoutes() {
  return (
    <Routes>
      <Route path="/login" element={<PublicRoute><Login /></PublicRoute>} />
      <Route path="/signup" element={<PublicRoute><Signup /></PublicRoute>} />
      <Route path="/" element={<PrivateRoute><PostList /></PrivateRoute>} />
      <Route path="/category/:slug" element={<PrivateRoute><CategoryPosts /></PrivateRoute>} />
      <Route path="/posts/new" element={<PrivateRoute><CreatePost /></PrivateRoute>} />
      <Route path="/posts/:id" element={<PrivateRoute><PostDetail /></PrivateRoute>} />
      <Route path="/posts/:id/edit" element={<PrivateRoute><EditPost /></PrivateRoute>} />
      <Route path="*" element={<Navigate to="/" />} />
    </Routes>
  );
}

function App() {
  return (
    <AuthProvider>
      <div className="min-h-screen bg-paper text-ink">
        <Navbar />
        <main className="max-w-5xl mx-auto px-4 py-8">
          <Breadcrumbs />
          <AppRoutes />
        </main>
      </div>
    </AuthProvider>
  );
}

export default App;