// src/pages/admin/GalleryList.tsx
import React, { useState, useEffect } from 'react';
import { collection, getDocs, deleteDoc, doc } from 'firebase/firestore';
import { db } from '../../firebase/firebase';
import GalleryModal from './components/GalleryModal';
import styles from './GalleryList.module.scss';
import { GalleryItem } from '../../types/GalleryItem';



const GalleryList = () => {
  const [items, setItems] = useState<GalleryItem[]>([]);
  const [selectedItem, setSelectedItem] = useState<GalleryItem | null>(null);
  const [showModal, setShowModal] = useState(false);

  const fetchGallery = async () => {
    const snapshot = await getDocs(collection(db, 'gallery'));
    const galleryData: GalleryItem[] = snapshot.docs.map((doc) => ({
      id: doc.id,
      ...doc.data(),
    })) as GalleryItem[];
    setItems(galleryData);
  };

  const handleDelete = async (id: string) => {
    await deleteDoc(doc(db, 'gallery', id));
    fetchGallery();
  };

  useEffect(() => {
    fetchGallery();
  }, []);

  return (
    <div className={styles.container}>
      <h2>Gallery</h2>
      <button onClick={() => { setSelectedItem(null); setShowModal(true); }}>New Upload</button>
      <div className={styles.grid}>
       {items.map((item) =>
item.id ? (
<div key={item.id} className={styles.card}>
{item.type === 'image' ? (
<img src={item.url} alt={item.title} />
) : (
<video src={item.url} controls />
)}
<h3>{item.title}</h3>
<p>{item.description}</p>
<div className={styles.actions}>
<button onClick={() => { setSelectedItem(item); setShowModal(true); }}>Edit</button>
<button onClick={() => handleDelete(item.id!)}>Delete</button>
</div>
</div>
) : null
)}
      </div>
      {showModal && (
        <GalleryModal
          item={selectedItem}
          onClose={() => setShowModal(false)}
          onRefresh={fetchGallery}
        />
      )}
    </div>
  );
};

export default GalleryList;
