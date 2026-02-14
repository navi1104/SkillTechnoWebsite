import React, { useEffect, useState } from 'react';
import { collection, getDocs } from 'firebase/firestore';
import { db } from '../firebase/firebase';
import styles from './Gallery.module.scss';
import GalleryModal from '../components/GalleryModal/GalleryModal';
import { GalleryItem } from '../types/GalleryItem';

const Gallery = () => {
  const [items, setItems] = useState<GalleryItem[]>([]);
  const [filteredItems, setFilteredItems] = useState<GalleryItem[]>([]);
  const [selected, setSelected] = useState<GalleryItem | null>(null);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState<'all' | 'image' | 'video'>('all');
  const [imageLoadStates, setImageLoadStates] = useState<{ [key: string]: boolean }>({});

  useEffect(() => {
    const fetchGallery = async () => {
      try {
        const snapshot = await getDocs(collection(db, 'gallery'));
        const list = snapshot.docs.map(doc => ({
          id: doc.id,
          ...doc.data()
        })) as GalleryItem[];
        setItems(list);
        setFilteredItems(list);
      } catch (error) {
        console.error('Error fetching gallery:', error);
      } finally {
        setLoading(false);
      }
    };
    fetchGallery();
  }, []);

  useEffect(() => {
    if (filter === 'all') {
      setFilteredItems(items);
    } else {
      setFilteredItems(items.filter(item => item.type === filter));
    }
  }, [filter, items]);

  const handleImageLoad = (id: string) => {
    setImageLoadStates(prev => ({ ...prev, [id]: true }));
  };

  return (
    <div className={styles.gallery}>
      {/* Hero Section */}
      <section className={styles.hero}>
        <div className={styles.heroContainer}>
          <h1>Our Gallery</h1>
          <p>Explore our collection of memorable moments and achievements</p>
        </div>
      </section>

      {/* Main Content */}
      <section className={styles.mainSection}>
        <div className={styles.container}>
          {/* Filters */}
          <div className={styles.filterBar}>
            <button
              className={`${styles.filterBtn} ${filter === 'all' ? styles.active : ''}`}
              onClick={() => setFilter('all')}
            >
              All
            </button>
            <button
              className={`${styles.filterBtn} ${filter === 'image' ? styles.active : ''}`}
              onClick={() => setFilter('image')}
            >
              Photos
            </button>
            <button
              className={`${styles.filterBtn} ${filter === 'video' ? styles.active : ''}`}
              onClick={() => setFilter('video')}
            >
              Videos
            </button>
          </div>

          {/* Loading State */}
          {loading ? (
            <div className={styles.loadingState}>
              <div className={styles.spinner}></div>
              <p>Loading gallery...</p>
            </div>
          ) : filteredItems.length === 0 ? (
            /* Empty State */
            <div className={styles.emptyState}>
              <div className={styles.emptyIcon}>📷</div>
              <h3>No items found</h3>
              <p>There are no {filter === 'all' ? '' : filter} items in the gallery yet.</p>
            </div>
          ) : (
            /* Gallery Grid */
            <div className={styles.grid}>
              {filteredItems.map((item) => (
                <div
                  key={item.id}
                  className={styles.card}
                  onClick={() => setSelected(item)}
                >
                  <div className={styles.mediaWrapper}>
                    {item.type === 'image' ? (
                      <>
                        {!imageLoadStates[item.id] && (
                          <div className={styles.imagePlaceholder}>
                            <div className={styles.placeholderSpinner}></div>
                          </div>
                        )}
                        <img
                          src={item.url}
                          alt={item.title || 'Gallery image'}
                          onLoad={() => handleImageLoad(item.id)}
                          style={{ opacity: imageLoadStates[item.id] ? 1 : 0 }}
                        />
                      </>
                    ) : (
                      <>
                        <video src={item.url} />
                        <div className={styles.playOverlay}>
                          <svg width="48" height="48" viewBox="0 0 48 48" fill="none">
                            <circle cx="24" cy="24" r="24" fill="rgba(0, 0, 0, 0.5)" />
                            <path d="M18 16L32 24L18 32V16Z" fill="white" />
                          </svg>
                        </div>
                      </>
                    )}
                  </div>
                  {item.title && (
                    <div className={styles.cardInfo}>
                      <h4>{item.title}</h4>
                    </div>
                  )}
                </div>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Modal */}
      {selected && (
        <GalleryModal item={selected} onClose={() => setSelected(null)} />
      )}
    </div>
  );
};

export default Gallery;