import React, { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import axios from 'axios';
import { useAuth } from '../context/AuthContext';
import { API_URL } from '../config';

function PostDetail() {
  const { id } = useParams();
  const { user, token } = useAuth();
  const navigate = useNavigate();
  const [post, setPost] = useState(null);
  const [allPosts, setAllPosts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [error, setError] = useState('');

  useEffect(() => {
    Promise.all([
      axios.get(`${API_URL}/posts/${id}`),
      axios.get(`${API_URL}/posts/`),
      axios.get(`${API_URL}/categories/`),
    ])
      .then(([postRes, postsRes, catRes]) => {
        setPost(postRes.data);
        setAllPosts(postsRes.data.items || postsRes.data);
        setCategories(catRes.data);
      })
      .catch(() => setError('Failed to load post'));
  }, [id]);

  const handleDelete = async () => {
    if (!window.confirm('Delete this post?')) return;
    try {
      await axios.delete(`${API_URL}/posts/${id}`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      navigate('/');
    } catch (err) {
      setError(err.response?.data?.detail || 'Failed to delete post');
    }
  };

  const handleCommentSubmit = async (e) => {
    e.preventDefault();
    const text = e.target.comment.value;
    try {
      await axios.post(
        `${API_URL}/comments/post/${id}`,
        { content: text },
        { headers: { Authorization: `Bearer ${token}` } }
      );
      e.target.comment.value = '';
      setPost((prev) => ({
        ...prev,
        comments: [...(prev.comments || []), { content: text }],
      }));
    } catch (err) {
      setError(err.response?.data?.detail || 'Failed to add comment');
    }
  };

  const handleCommentDelete = async (commentId) => {
    try {
      await axios.delete(`${API_URL}/comments/${commentId}`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      setPost((prev) => ({
        ...prev,
        comments: prev.comments.filter((c) => c.id !== commentId),
      }));
    } catch (err) {
      setError(err.response?.data?.detail || 'Failed to delete comment');
    }
  };

  if (!post) return <div className="text-center py-12 text-ink-faint">{error || 'Loading...'}</div>;

  const isAuthor = user && post.author_id === user.id;
  const categoryName = post.category?.name || 'Uncategorized';

  // Get posts in same category (excluding current post)
  const categoryPosts = post.category
    ? allPosts.filter((p) => p.category && p.category.slug === post.category.slug && p.id !== post.id).slice(0, 5)
    : [];

  return (
    <section className="flex gap-8">
      {/* Left sidebar: Recent posts in category */}
      <aside className="w-64 flex-shrink-0">
        <h2 className="text-lg font-display font-bold mb-4 text-ink">
          {categoryName} ({post.category ? post.category.slug === categoryName ? allPosts.filter(p => !p.category).length : allPosts.filter(p => p.category && p.category.slug === post.category.slug).length : 0})
        </h2>
        {categoryPosts.length === 0 ? (
          <p className="text-ink-faint text-sm">No other posts in this category.</p>
        ) : (
          <div className="space-y-3">
            {categoryPosts.map((p) => (
              <Link key={p.id} to={`/posts/${p.id}`} className="block px-3 py-2 rounded border border-line text-sm hover:bg-line transition">
                <span className="font-medium text-ink block">{p.title}</span>
              </Link>
            ))}
          </div>
        )}
        <Link to={`/?category=${post.category?.slug || ''}`} className="block mt-4 text-sm font-medium text-moss-deep hover:underline">
          View all →
        </Link>
      </aside>

      {/* Main content: Post detail */}
      <article className="flex-1">
        <h1 className="text-3xl font-display font-bold mb-4 text-ink">{post.title}</h1>
        <p className="text-sm text-ink-faint mb-6">
          by {post.author_username} · {new Date(post.created_at).toLocaleString()}
        </p>

        <div className="prose prose-base max-w-none mb-8 whitespace-pre-wrap">{post.content}</div>

        {isAuthor && (
          <div className="flex gap-3 mb-8">
            <Link to={`/posts/${post.id}/edit`} className="text-sm font-medium text-moss-deep hover:underline">Edit</Link>
            <button onClick={handleDelete} className="text-sm font-medium text-clay-deep hover:underline">Delete</button>
          </div>
        )}

        <section>
          <h3 className="text-xl font-display font-bold mb-4">Comments ({post.comments?.length || 0})</h3>
          {post.comments?.length === 0 ? (
            <p className="text-ink-faint py-4">Be the first to comment.</p>
          ) : (
            <div className="divide-y divide-line mb-4">
              {post.comments.map((comment) => (
                <div key={comment.id} className="py-3 flex justify-between items-start">
                  <p className="text-base text-ink/80 whitespace-pre-wrap">{comment.content}</p>
                  {user && comment.author_id === user.id && (
                    <button
                      onClick={() => handleCommentDelete(comment.id)}
                      className="text-sm text-clay-deep hover:underline"
                    >
                      Delete
                    </button>
                  )}
                </div>
              ))}
            </div>
          )}
          <form onSubmit={handleCommentSubmit} className="mt-4">
            <textarea
              name="comment"
              defaultValue=""
              placeholder="Add a comment…"
              rows={3}
              required
              className="w-full px-3 py-2 border border-line rounded text-ink focus:outline-none focus:ring-2 focus:ring-moss"
            />
            <button type="submit" className="mt-2 py-2 px-4 text-sm font-medium rounded text-white bg-moss-deep hover:bg-moss transition">
              Post Comment
            </button>
          </form>
        </section>
      </article>
    </section>
  );
}

export default PostDetail;