// src/pages/admin/GalleryModal.tsx
import React, { useState, useEffect } from 'react';
import styles from './GalleryModal.module.scss';
import { db,storage } from '../../../firebase/firebase';
import { collection, addDoc, doc, updateDoc } from 'firebase/firestore';
import { ref, uploadBytes, getDownloadURL } from 'firebase/storage';
import { GalleryItem } from '../../../types/GalleryItem';

interface Props {
  item: GalleryItem | null;
  onClose: () => void;
  onRefresh: () => void;
}

const compressImage = (file: File): Promise<Blob> => {
  return new Promise((resolve) => {
    const img = document.createElement('img');
    const canvas = document.createElement('canvas');
    const reader = new FileReader();
    reader.onload = (e) => {
      img.onload = () => {
        const scale = 800 / img.width;
        canvas.width = 800;
        canvas.height = img.height * scale;
        const ctx = canvas.getContext('2d');
        ctx?.drawImage(img, 0, 0, canvas.width, canvas.height);
        canvas.toBlob((blob) => {
          if (blob) resolve(blob);
        }, 'image/jpeg', 0.8);
      };
      img.src = e.target?.result as string;
    };
    reader.readAsDataURL(file);
  });
};

const GalleryModal: React.FC<Props> = ({ item, onClose, onRefresh }) => {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [file, setFile] = useState<File | null>(null);
  const [type, setType] = useState<'image' | 'video'>('image');

  useEffect(() => {
    if (item) {
      setTitle(item.title);
      setDescription(item.description);
      setType(item.type);
    }
  }, [item]);

  const handleUpload = async () => {
    let url = item?.url || '';
    if (file) {
      const path = `gallery/${Date.now()}_${file.name}`;
      const storageRef = ref(storage, path);
      const uploadFile =
        type === 'image' ? await compressImage(file) : file;
      await uploadBytes(storageRef, uploadFile);
      url = await getDownloadURL(storageRef);
    }

    const data = { title, description, type, url };

    if (item?.id) {
      const docRef = doc(db, 'gallery', item.id);
      await updateDoc(docRef, data);
    } else {
      await addDoc(collection(db, 'gallery'), data);
    }

    onRefresh();
    onClose();
  };

  return (
    <div className={styles.backdrop}>
      <div className={styles.modal}>
        <h2>{item ? 'Edit' : 'Upload'} Media</h2>
        <input
          type="text"
          placeholder="Title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />
        <textarea
          placeholder="Description"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
        />
        <select value={type} onChange={(e) => setType(e.target.value as 'image' | 'video')}>
          <option value="image">Image</option>
          <option value="video">Video</option>
        </select>
        <input type="file" onChange={(e) => setFile(e.target.files?.[0] || null)} />
        <div className={styles.actions}>
          <button onClick={onClose}>Cancel</button>
          <button onClick={handleUpload}>Save</button>
        </div>
      </div>
    </div>
  );
};

export default GalleryModal;
