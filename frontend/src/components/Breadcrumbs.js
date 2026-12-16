import React from 'react';
import { Link, useLocation } from 'react-router-dom';

function Breadcrumbs() {
  const location = useLocation();
  const parts = location.pathname.split('/').filter(Boolean);

  const breadcrumbLabels = {
    '': 'Home',
    posts: 'Posts',
    login: 'Login',
    signup: 'Sign Up',
  };

  return (
    <nav aria-label="breadcrumb" className="text-sm mb-4">
      <ol className="flex items-center space-x-2">
        <li>
          <Link to="/" className="text-ink-faint hover:text-ink transition">
            Home
          </Link>
        </li>
        {parts.length > 0 && (
          <>
            {parts.map((part, index) => {
              const pathMatch = part.match(/^(\d+)$/);
              const label = pathMatch ? `Post #${part}` : (breadcrumbLabels[part.toLowerCase()] || part);
              const href = `/${parts.slice(0, index + 1).join('/')}`;

              return (
                <li key={index} className="flex items-center">
                  <span className="mx-2 text-ink-faint">/</span>
                  <Link to={href} className="hover:text-ink transition">
                    {label}
                  </Link>
                </li>
              );
            })}
          </>
        )}
      </ol>
    </nav>
  );
}

export default Breadcrumbs;