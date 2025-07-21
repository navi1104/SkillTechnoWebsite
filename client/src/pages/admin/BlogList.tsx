// src/pages/BlogList.tsx
import React, { useEffect, useState } from 'react';
import styles from './BlogList.module.scss';
import { getDocs, collection, deleteDoc, doc } from 'firebase/firestore';
import { db } from '../../firebase/firebase';
import { Blog } from '../../types/Blog';
import BlogEditorModal from './BlogEditorModal';

const BlogList = () => {
  const [blogs, setBlogs] = useState<Blog[]>([]);
  const [selectedBlog, setSelectedBlog] = useState<Blog | null>(null);
  const [modalOpen, setModalOpen] = useState(false);

  const fetchBlogs = async () => {
    const snapshot = await getDocs(collection(db, 'blogs'));
    const data = snapshot.docs.map(doc => ({
      id: doc.id,
      ...doc.data()
    })) as Blog[];
    setBlogs(data);
  };

  const handleDelete = async (id?: string) => {
    if (!id) return;
    const confirmDelete = window.confirm('Are you sure you want to delete this blog?');
    if (!confirmDelete) return;
    await deleteDoc(doc(db, 'blogs', id));
    fetchBlogs();
  };

  const handleEdit = (blog: Blog) => {
    setSelectedBlog(blog);
    setModalOpen(true);
  };

  const handleNewBlog = () => {
    setSelectedBlog(null);
    setModalOpen(true);
  };

  useEffect(() => {
    fetchBlogs();
  }, []);

  return (
    <div className={styles.container}>
      <div className={styles.header}>
        <h2>All Blogs</h2>
        <button onClick={handleNewBlog} className={styles.newBlogBtn}>+ New Blog</button>
      </div>

      <ul className={styles.blogList}>
        {blogs.map((blog) => (
          <li key={blog.id} className={styles.blogItem}>
            <div className={styles.blogInfo}>
              <strong>{blog.title}</strong>
              <p>By {blog.author}</p>
            </div>
            <div className={styles.actions}>
              <button onClick={() => handleEdit(blog)}>✏️ Edit</button>
              <button onClick={() => handleDelete(blog.id)}>🗑️ Delete</button>
            </div>
          </li>
        ))}
      </ul>

      {modalOpen && (
        <BlogEditorModal
          blog={selectedBlog}
          onClose={() => {
            setModalOpen(false);
            fetchBlogs();
          }}
        />
      )}
    </div>
  );
};

export default BlogList;
