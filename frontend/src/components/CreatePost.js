import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import { useAuth } from '../context/AuthContext';
import { API_URL } from '../config';

function CreatePost() {
  const { token } = useAuth();
  const navigate = useNavigate();
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const [categoryId, setCategoryId] = useState('');
  const [categories, setCategories] = useState([]);
  const [error, setError] = useState('');

  useEffect(() => {
    axios.get(`${API_URL}/categories/`).then((res) => setCategories(res.data)).catch(() => {});
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await axios.post(
        `${API_URL}/posts/`,
        { title, content, category_id: categoryId || null },
        { headers: { Authorization: `Bearer ${token}` } }
      );
      navigate(`/posts/${res.data.id}`);
    } catch (err) {
      setError(err.response?.data?.detail || 'Failed to create post');
    }
  };

  return (
    <section>
      <h1 className="text-3xl font-display font-bold mb-6">New Post</h1>
      {error && <div className="mb-4 p-3 bg-clay/10 text-clay-deep rounded">{error}</div>}
      <form onSubmit={handleSubmit} className="space-y-4 max-w-2xl">
        <div>
          <label htmlFor="title" className="text-sm text-ink-soft mb-1 block">Title</label>
          <input id="title" type="text" value={title} onChange={(e) => setTitle(e.target.value)} required className="w-full px-3 py-2 border border-line rounded text-ink focus:outline-none focus:ring-2 focus:ring-moss" />
        </div>
        <div>
          <label htmlFor="category" className="text-sm text-ink-soft mb-1 block">Category</label>
          <select id="category" value={categoryId} onChange={(e) => setCategoryId(e.target.value)} className="w-full px-3 py-2 border border-line rounded text-ink bg-paper focus:outline-none focus:ring-2 focus:ring-moss">
            <option value="">No category</option>
            {categories.map((cat) => (
              <option key={cat.id} value={cat.id}>{cat.name}</option>
            ))}
          </select>
        </div>
        <div>
          <label htmlFor="content" className="text-sm text-ink-soft mb-1 block">Content</label>
          <textarea id="content" value={content} onChange={(e) => setContent(e.target.value)} required rows={8} className="w-full px-3 py-2 border border-line rounded text-ink focus:outline-none focus:ring-2 focus:ring-moss font-base" />
        </div>
        <button type="submit" className="py-2 px-4 text-sm font-medium rounded text-white bg-moss-deep hover:bg-moss transition">Publish</button>
      </form>
    </section>
  );
}

export default CreatePost;