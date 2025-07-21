// src/pages/gallery/Gallery.tsx
import React, { useEffect, useState } from 'react';
import { collection, getDocs } from 'firebase/firestore';
import { db } from '../firebase/firebase';
import styles from './Gallery.module.scss';
import GalleryModal from '../components/GalleryModal/GalleryModal';
import { GalleryItem } from '../types/GalleryItem';

const Gallery = () => {
  const [items, setItems] = useState<GalleryItem[]>([]);
  const [selected, setSelected] = useState<GalleryItem | null>(null);

  useEffect(() => {
    const fetchGallery = async () => {
      const snapshot = await getDocs(collection(db, 'gallery'));
      const list = snapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data()
      })) as GalleryItem[];
      setItems(list);
    };
    fetchGallery();
  }, []);

  return (
    <div className={styles.container}>
      <h1>Gallery</h1>
      <div className={styles.grid}>
        {items.map(item => (
          <div
            key={item.id}
            className={styles.card}
            onClick={() => setSelected(item)}
          >
            {item.type === 'image' ? (
              <img src={item.url} alt={item.title} />
            ) : (
              <video src={item.url} />
            )}
          </div>
        ))}
      </div>

      {selected && (
        <GalleryModal item={selected} onClose={() => setSelected(null)} />
      )}
    </div>
  );
};

export default Gallery;
