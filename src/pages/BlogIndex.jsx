import { useState } from 'react';
import { Link } from 'react-router-dom';
import { blogs } from '../data/blogs';
import './BlogPages.css';

const POSTS_PER_PAGE = 9;

function BlogIndex() {
  const [currentPage, setCurrentPage] = useState(1);

  const sortedBlogs = [...blogs].sort((a, b) => {
    if (a.order != null && b.order != null) return a.order - b.order;
    if (a.order != null) return -1;
    if (b.order != null) return 1;
    return new Date(b.date) - new Date(a.date);
  });
  const totalPages = Math.ceil(sortedBlogs.length / POSTS_PER_PAGE);
  const startIndex = (currentPage - 1) * POSTS_PER_PAGE;
  const currentBlogs = sortedBlogs.slice(startIndex, startIndex + POSTS_PER_PAGE);

  const formatDate = (dateStr) => {
    const d = new Date(dateStr);
    return d.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
  };

  const goToPage = (page) => {
    setCurrentPage(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="blog-page">
      <section className="blog-hero">
        <div className="container">
          <h1 className="section-label">Our Blog</h1>
        </div>
      </section>

      <section className="blog-list">
        <div className="container">
          <div className="blog-grid">
            {currentBlogs.map((blog) => (
              <Link to={`/blog/${blog.id}`} className="blog-card" key={blog.id}>
                <div className="blog-card-image-wrap">
                  <img src={blog.image} alt={blog.imageAlt || blog.title} className="blog-card-image" loading="lazy" />
                </div>
                <div className="blog-card-body">
                  <span className="blog-card-category">{blog.category}</span>
                  <div className="blog-card-meta">
                    <span className="blog-card-date">
                      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect width="18" height="18" x="3" y="4" rx="2" ry="2"/><path d="M16 2v4"/><path d="M8 2v4"/><path d="M3 10h18"/></svg>
                      {formatDate(blog.date)}
                    </span>
                    <span className="blog-card-readtime">{blog.readTime}</span>
                  </div>
                  <h3>{blog.title}</h3>
                  <p>{blog.excerpt}</p>
                  <span className="blog-card-link">
                    Read More
                    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14"/><path d="m12 5 7 7-7 7"/></svg>
                  </span>
                </div>
              </Link>
            ))}
          </div>

          {totalPages > 1 && (
            <nav className="blog-pagination" aria-label="Blog pagination">
              <button
                className="blog-pagination-btn blog-pagination-prev"
                disabled={currentPage === 1}
                onClick={() => goToPage(currentPage - 1)}
              >
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m15 18-6-6 6-6"/></svg>
                Previous
              </button>

              <div className="blog-pagination-pages">
                {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
                  <button
                    key={page}
                    className={`blog-pagination-page ${currentPage === page ? 'active' : ''}`}
                    onClick={() => goToPage(page)}
                  >
                    {page}
                  </button>
                ))}
              </div>

              <button
                className="blog-pagination-btn blog-pagination-next"
                disabled={currentPage === totalPages}
                onClick={() => goToPage(currentPage + 1)}
              >
                Next
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m9 18 6-6-6-6"/></svg>
              </button>
            </nav>
          )}
        </div>
      </section>
    </div>
  );
}

export default BlogIndex;
