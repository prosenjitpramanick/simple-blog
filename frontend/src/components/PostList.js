import React, { useState, useEffect } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import axios from 'axios';
import { API_URL } from '../config';

function PostList() {
  const [posts, setPosts] = useState([]);
  const [total, setTotal] = useState(0);
  const [categories, setCategories] = useState([]);
  const [activeCategory, setActiveCategory] = useState(null);
  const [page, setPage] = useState(1);
  const [loading, setLoading] = useState(true);
  const location = useLocation();
  const navigate = useNavigate();
  const limit = 5;

  useEffect(() => {
    const params = new URLSearchParams(location.search);
    const categorySlug = params.get('category');
    const pageNum = parseInt(params.get('page') || '1', 10);
    const isNullCategory = categorySlug === 'null' || !categorySlug;

    setActiveCategory(isNullCategory ? null : categorySlug);
    setPage(pageNum);

    const skip = (pageNum - 1) * limit;
    const catQuery = isNullCategory ? '' : `&category=${categorySlug}`;

    Promise.all([
      axios.get(`${API_URL}/posts/?skip=${skip}&limit=${limit}${catQuery}`),
      axios.get(`${API_URL}/categories/`),
    ])
      .then(([postsRes, categoriesRes]) => {
        setPosts(postsRes.data.items);
        setTotal(postsRes.data.total);
        setCategories(categoriesRes.data);
      })
      .catch((err) => console.error(err))
      .finally(() => setLoading(false));
  }, [location.search]);

  const handleCategoryClick = (slug) => {
    if (activeCategory === slug) {
      navigate('/');
    } else {
      navigate(`/?category=${slug}&page=1`);
    }
  };

  const handlePageChange = (newPage) => {
    const catParam = activeCategory ? `&category=${activeCategory}` : '';
    navigate(`/?page=${newPage}${catParam}`);
  };

  const activeCategoryInfo = categories.find((c) => c.slug === activeCategory);
  const totalPages = Math.ceil(total / limit);

  if (loading) return <div className="text-center py-12 text-ink-faint">Loading posts…</div>;

  return (
    <section className="flex gap-8">
      {/* Left sidebar: Categories */}
      <aside className="w-64 flex-shrink-0">
        <h2 className="text-lg font-display font-bold mb-4 text-ink">Categories</h2>
        <nav className="space-y-2">
          <button
            onClick={() => handleCategoryClick(null)}
            className={`w-full text-left px-3 py-2 rounded text-sm font-medium transition ${
              !activeCategory
                ? 'bg-moss-deep text-white'
                : 'bg-line text-ink hover:bg-line'
            }`}
          >
            All Posts
          </button>
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => handleCategoryClick(cat.slug)}
              className={`w-full text-left px-3 py-2 rounded text-sm font-medium transition ${
                activeCategory === cat.slug
                  ? 'bg-moss-deep text-white'
                  : 'bg-line text-ink hover:bg-line'
              }`}
            >
              {cat.name} ({cat.post_count || 0})
            </button>
          ))}
        </nav>
      </aside>

      {/* Main content: Posts */}
      <article className="flex-1">
        <h1 className="text-3xl font-display font-bold mb-8 text-center">
          {activeCategoryInfo ? activeCategoryInfo.name : 'All Posts'}
        </h1>
        {posts.length === 0 ? (
          <p className="text-center text-ink-faint py-12">
            {activeCategory ? 'No posts in this category.' : 'No posts yet. Be the first to write one.'}
          </p>
        ) : (
          <>
            <div className="divide-y divide-line">
              {posts.map((post) => (
                <article key={post.id} className="py-6 first:pt-0 last:pb-0">
                  <Link to={`/posts/${post.id}`} className="block">
                    {post.category && (
                      <span className="text-xs text-ink-faint uppercase tracking-wide mb-2">
                        {post.category.name}
                      </span>
                    )}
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
                  onClick={() => handlePageChange(page - 1)}
                  className="px-3 py-1 rounded border border-line text-sm disabled:opacity-40 hover:bg-line transition"
                >
                  Previous
                </button>
                <span className="text-sm text-ink-soft">
                  Page {page} of {totalPages}
                </span>
                <button
                  disabled={page >= totalPages}
                  onClick={() => handlePageChange(page + 1)}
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

export default PostList;