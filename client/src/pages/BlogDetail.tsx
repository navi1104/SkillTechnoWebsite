import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { doc, getDoc } from 'firebase/firestore';
import { db } from '../firebase/firebase';
import styles from './BlogDetail.module.scss';
import { Blog } from '../types/Blog';

const BlogDetail = () => {
  const { id } = useParams();
  const [blog, setBlog] = useState<Blog | null>(null);

  useEffect(() => {
    const fetchBlog = async () => {
      if (!id) return;
      const docRef = doc(db, 'blogs', id);
      const docSnap = await getDoc(docRef);
      if (docSnap.exists()) {
        setBlog({ id: docSnap.id, ...docSnap.data() } as Blog);
      }
    };
    fetchBlog();
  }, [id]);

  if (!blog) return <div className={styles.loading}>Loading...</div>;

  return (
<div className={styles.container}>
  <h1>{blog.title}</h1>
  <p className={styles.meta}>By {blog.author}</p>
  <div className={styles.layout}>
    {blog.coverImage && (
      <img src={blog.coverImage} alt={blog.title} className={styles.hero} />
    )}
    <div className={styles.content}>
      {blog.content.split('\n').map((para, idx) => (
        <p key={idx}>{para}</p>
      ))}
    </div>
  </div>
</div>

  );
};

export default BlogDetail;
