import React, { useState, useEffect } from 'react';
import { useParams, Link, useNavigate, useLocation } from 'react-router-dom';
import axios from 'axios';
import { API_URL } from '../config';

function CategoryPosts() {
  const { slug } = useParams();
  const navigate = useNavigate();
  const location = useLocation();
  const [posts, setPosts] = useState([]);
  const [total, setTotal] = useState(0);
  const [loading, setLoading] = useState(true);
  const limit = 5;

  const params = new URLSearchParams(location.search);
  const page = parseInt(params.get('page') || '1', 10);

  useEffect(() => {
    const skip = (page - 1) * limit;
    // Get all posts for this category to filter or get paginated
    axios.get(`${API_URL}/posts/?skip=${skip}&limit=${limit}&category=${slug}`)
      .then((res) => {
        setPosts(res.data.items);
        setTotal(res.data.total);
      })
      .catch((err) => console.error(err))
      .finally(() => setLoading(false));
  }, [slug, page]);

  if (loading) return <div className="text-center py-12 text-ink-faint">Loading posts…</div>;

  const totalPages = Math.ceil(total / limit);

  return (
    <section className="flex gap-8">
      {/* Left sidebar: Recent 5 posts in category */}
      <aside className="w-64 flex-shrink-0">
        <h2 className="text-lg font-display font-bold mb-4 text-ink">
          Recent in {slug}
        </h2>
        <div className="space-y-3">
          {posts.slice(0, 5).map((p) => (
            <Link key={p.id} to={`/posts/${p.id}`} className="block px-3 py-2 rounded border border-line text-sm hover:bg-line transition">
              <span className="font-medium text-ink block">{p.title}</span>
            </Link>
          ))}
        </div>
        <Link to={`/?category=${slug}`} className="block mt-4 text-sm font-medium text-moss-deep hover:underline">
          View all posts in {slug} →
        </Link>
      </aside>

      {/* Main content: Paginated posts */}
      <article className="flex-1">
        <h1 className="text-3xl font-display font-bold mb-8">Category: {slug}</h1>
        {posts.length === 0 ? (
          <p className="text-center text-ink-faint py-12">No posts in this category.</p>
        ) : (
          <>
            <div className="divide-y divide-line">
              {posts.map((post) => (
                <article key={post.id} className="py-6 first:pt-0 last:pb-0">
                  <Link to={`/posts/${post.id}`} className="block">
                    <h2 className="text-2xl font-display font-bold text-ink hover:text-moss-deep transition mb-1">{post.title}</h2>
                    <p className="text-sm text-ink-faint mb-2">by {post.author_username} · {new Date(post.created_at).toLocaleDateString()}</p>
                    <p className="text-base text-ink/80 line-clamp-3">{post.content}</p>
                  </Link>
                </article>
              ))}
            </div>
            {/* Pagination */}
            {totalPages > 1 && (
              <div className="flex justify-center items-center gap-4 mt-8 pt-4 border-t border-line">
                <button
                  disabled={page <= 1}
                  onClick={() => navigate(`/category/${slug}?page=${page - 1}`)}
                  className="px-3 py-1 rounded border border-line text-sm disabled:opacity-40 hover:bg-line transition"
                >
                  Previous
                </button>
                <span className="text-sm text-ink-soft">Page {page} of {totalPages}</span>
                <button
                  disabled={page >= totalPages}
                  onClick={() => navigate(`/category/${slug}?page=${page + 1}`)}
                  className="px-3 py-1 rounded border border-line text-sm disabled:opacity-40 hover:bg-line transition"
                >
                  Next
                </button>
              </div>
            )}
          </>
        )}
      </article>
    </section>
  );
}

export default CategoryPosts;