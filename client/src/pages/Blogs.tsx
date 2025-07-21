// src/pages/blog/BlogList.tsx
import React, { useEffect, useState } from 'react';
import { collection, getDocs } from 'firebase/firestore';
import { db } from '../firebase/firebase';
import { Link } from 'react-router-dom';
import styles from './Blogs.module.scss';
import { Blog } from '../types/Blog';



const Blogs = () => {
  const [blogs, setBlogs] = useState<Blog[]>([]);

  useEffect(() => {
    const fetchBlogs = async () => {
      const snapshot = await getDocs(collection(db, 'blogs'));
      const blogList = snapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data()
      })) as Blog[];
      setBlogs(blogList);
    };
    fetchBlogs();
  }, []);

  return (
    <div className={styles.container}>
      <h1>Blogs</h1>
      <div className={styles.grid}>
        {blogs.map(blog => (
          <Link to={`/blogs/${blog.id}`} key={blog.id} className={styles.card}>
            {blog.coverImage && <img src={blog.coverImage} alt={blog.title} />}
            <h3>{blog.title}</h3>
            <p>By {blog.author}</p>
          </Link>
        ))}
      </div>
    </div>
  );
};

export default Blogs;
