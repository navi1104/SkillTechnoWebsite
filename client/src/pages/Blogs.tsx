import React, { useEffect, useState } from 'react';
import { collection, getDocs } from 'firebase/firestore';
import { db } from '../firebase/firebase';
import { Link } from 'react-router-dom';
import styles from './Blogs.module.scss';
import { Blog } from '../types/Blog';

const Blogs = () => {
  const [blogs, setBlogs] = useState<Blog[]>([]);
  const [filteredBlogs, setFilteredBlogs] = useState<Blog[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('all');

  useEffect(() => {
    const fetchBlogs = async () => {
      try {
        const snapshot = await getDocs(collection(db, 'blogs'));
        const blogList = snapshot.docs.map(doc => ({
          id: doc.id,
          ...doc.data()
        })) as Blog[];
        
        // Sort by date (newest first) if createdAt exists
        const sortedBlogs = blogList.sort((a, b) => {
          if (a.createdAt && b.createdAt) {
            return b.createdAt.toMillis() - a.createdAt.toMillis();
          }
          return 0;
        });
        
        setBlogs(sortedBlogs);
        setFilteredBlogs(sortedBlogs);
      } catch (error) {
        console.error('Error fetching blogs:', error);
      } finally {
        setLoading(false);
      }
    };
    fetchBlogs();
  }, []);

  // Extract unique categories
  const categories = ['all', ...Array.from(new Set(blogs.map(blog => blog.category).filter(Boolean)))];

  // Filter blogs based on search and category
  useEffect(() => {
    let filtered = blogs;

    // Filter by category
    if (selectedCategory !== 'all') {
      filtered = filtered.filter(blog => blog.category === selectedCategory);
    }

    // Filter by search term
    if (searchTerm) {
      filtered = filtered.filter(blog =>
        blog.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
        blog.author?.toLowerCase().includes(searchTerm.toLowerCase()) ||
        blog.excerpt?.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    setFilteredBlogs(filtered);
  }, [searchTerm, selectedCategory, blogs]);

  const formatDate = (timestamp: any) => {
    if (!timestamp) return '';
    const date = timestamp.toDate ? timestamp.toDate() : new Date(timestamp);
    return date.toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: 'numeric' });
  };

  return (
    <div className={styles.blogsPage}>
      {/* Hero Section */}
      <section className={styles.hero}>
        <div className={styles.heroContainer}>
          <h1>Our Blog</h1>
          <p>Insights, stories, and updates from our team</p>
        </div>
      </section>

      {/* Main Content */}
      <section className={styles.mainSection}>
        <div className={styles.container}>
          {/* Search & Filter Bar */}
          <div className={styles.controlsBar}>
            <div className={styles.searchBox}>
              <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
                <path d="M9 17C13.4183 17 17 13.4183 17 9C17 4.58172 13.4183 1 9 1C4.58172 1 1 4.58172 1 9C1 13.4183 4.58172 17 9 17Z" stroke="currentColor" strokeWidth="2"/>
                <path d="M14.5 14.5L19 19" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
              </svg>
              <input
                type="text"
                placeholder="Search articles..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
              {searchTerm && (
                <button className={styles.clearBtn} onClick={() => setSearchTerm('')}>
                  ×
                </button>
              )}
            </div>

            {categories.length > 1 && (
              <div className={styles.categories}>
                {categories.map((category) => (
                  <button
                    key={category}
                    className={`${styles.categoryBtn} ${selectedCategory === category ? styles.active : ''}`}
                    onClick={() => setSelectedCategory(category)}
                  >
                    {category === 'all' ? 'All' : category}
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Loading State */}
          {loading ? (
            <div className={styles.loadingState}>
              <div className={styles.spinner}></div>
              <p>Loading articles...</p>
            </div>
          ) : filteredBlogs.length === 0 ? (
            /* Empty State */
            <div className={styles.emptyState}>
              <div className={styles.emptyIcon}>📝</div>
              <h3>No articles found</h3>
              <p>
                {searchTerm || selectedCategory !== 'all'
                  ? 'Try adjusting your search or filters'
                  : 'Check back soon for new content'}
              </p>
              {(searchTerm || selectedCategory !== 'all') && (
                <button
                  onClick={() => {
                    setSearchTerm('');
                    setSelectedCategory('all');
                  }}
                  className={styles.resetBtn}
                >
                  Clear Filters
                </button>
              )}
            </div>
          ) : (
            /* Blog Grid */
            <div className={styles.grid}>
              {filteredBlogs.map((blog) => (
                <Link to={`/blogs/${blog.id}`} key={blog.id} className={styles.blogCard}>
                  {blog.coverImage && (
                    <div className={styles.imageWrapper}>
                      <img src={blog.coverImage} alt={blog.title} />
                      {blog.category && (
                        <span className={styles.categoryBadge}>{blog.category}</span>
                      )}
                    </div>
                  )}
                  <div className={styles.cardContent}>
                    <div className={styles.meta}>
                      {blog.author && (
                        <span className={styles.author}>
                          <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                            <path d="M8 8C10.2091 8 12 6.20914 12 4C12 1.79086 10.2091 0 8 0C5.79086 0 4 1.79086 4 4C4 6.20914 5.79086 8 8 8Z" fill="currentColor"/>
                            <path d="M8 10C3.58172 10 0 11.7909 0 14V16H16V14C16 11.7909 12.4183 10 8 10Z" fill="currentColor"/>
                          </svg>
                          {blog.author}
                        </span>
                      )}
                      {blog.createdAt && (
                        <span className={styles.date}>
                          <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                            <path d="M8 14C11.3137 14 14 11.3137 14 8C14 4.68629 11.3137 2 8 2C4.68629 2 2 4.68629 2 8C2 11.3137 4.68629 14 8 14Z" stroke="currentColor" strokeWidth="1.5"/>
                            <path d="M8 4V8L11 9" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
                          </svg>
                          {formatDate(blog.createdAt)}
                        </span>
                      )}
                    </div>
                    <h3>{blog.title}</h3>
                    {blog.excerpt && <p className={styles.excerpt}>{blog.excerpt}</p>}
                    <div className={styles.readMore}>
                      Read Article
                      <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                        <path d="M3 8H13M13 8L9 4M13 8L9 12" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                      </svg>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          )}
        </div>
      </section>
    </div>
  );
};

export default Blogs;