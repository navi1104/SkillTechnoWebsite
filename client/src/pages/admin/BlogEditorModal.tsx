// src/pages/BlogEditorModal.tsx
import React, { useState, useEffect, useRef } from 'react';
import styles from './BlogEditorModal.module.scss';
import { Blog } from '../../types/Blog';
import { auth, db, storage } from '../../firebase/firebase';
import { collection, addDoc, updateDoc, doc } from 'firebase/firestore';
import { ref, uploadBytes, getDownloadURL } from 'firebase/storage';

interface Props {
  blog: Blog | null;
  onClose: () => void;
}

const BlogEditorModal: React.FC<Props> = ({ blog, onClose }) => {
  const [formData, setFormData] = useState<Blog>({
    title: '',
    author: '',
    content: '',
    coverImage: ''
  });
  const [uploading, setUploading] = useState(false);
  const fileRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (blog) setFormData(blog);
  }, [blog]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const compressImage = (file: File, maxSize: number, quality: number): Promise<Blob> => {
    return new Promise((resolve, reject) => {
      const img = new Image();
      const reader = new FileReader();

      reader.onload = (e) => (img.src = e.target?.result as string);
      img.onload = () => {
        const canvas = document.createElement('canvas');
        let width = img.width;
        let height = img.height;

        if (width > height && width > maxSize) {
          height *= maxSize / width;
          width = maxSize;
        } else if (height > maxSize) {
          width *= maxSize / height;
          height = maxSize;
        }

        canvas.width = width;
        canvas.height = height;
        const ctx = canvas.getContext('2d');
        ctx?.drawImage(img, 0, 0, width, height);

        canvas.toBlob((blob) => {
          if (blob) resolve(blob);
          else reject(new Error('Compression failed'));
        }, 'image/jpeg', quality);
      };

      reader.readAsDataURL(file);
    });
  };

  const handleImageUpload = async (file: File): Promise<string> => {
    console.log("Uploading as:", auth.currentUser?.email);
    console.log("Uploading to:", `blogs/${Date.now()}_${file.name}`);
    const compressedBlob = await compressImage(file, 1024, 0.7);
    const imageRef = ref(storage, `blogs/${Date.now()}_${file.name}`);
    await uploadBytes(imageRef, compressedBlob);
    return await getDownloadURL(imageRef);
  };

  const handleSubmit = async () => {
    if (!formData.title || !formData.author || !formData.content) {
      alert('Please fill all required fields');
      return;
    }

    setUploading(true);

    try {
      let imageUrl = formData.coverImage;
      if (fileRef.current?.files?.[0]) {
        imageUrl = await handleImageUpload(fileRef.current.files[0]);
      }

      const blogData = {
        title: formData.title,
        author: formData.author,
        content: formData.content,
        coverImage: imageUrl
      };

      if (blog?.id) {
        await updateDoc(doc(db, 'blogs', blog.id), blogData);
      } else {
        await addDoc(collection(db, 'blogs'), blogData);
      }

      onClose();
    } catch (err) {
      console.error(err);
      alert('Something went wrong');
    } finally {
      setUploading(false);
    }
  };

  return (
    <div className={styles.modalBackdrop}>
      <div className={styles.modal}>
        <h2>{blog ? 'Edit Blog' : 'New Blog'}</h2>

        <label>Title</label>
        <input name="title" value={formData.title} onChange={handleChange} />

        <label>Author</label>
        <input name="author" value={formData.author} onChange={handleChange} />

        <label>Content</label>
        <textarea name="content" rows={8} value={formData.content} onChange={handleChange} />

        <label>Cover Image (optional)</label>
        <input type="file" accept="image/*" ref={fileRef} />
        {formData.coverImage && (
          <div className={styles.preview}>
            <img src={formData.coverImage} alt="Preview" />
          </div>
        )}

        <div className={styles.actions}>
          <button onClick={onClose}>Cancel</button>
          <button onClick={handleSubmit} disabled={uploading}>
            {uploading ? 'Saving...' : blog ? 'Update' : 'Create'}
          </button>
        </div>
      </div>
    </div>
  );
};

export default BlogEditorModal;
