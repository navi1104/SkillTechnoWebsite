// src/pages/gallery/GalleryModal.tsx
import React from 'react';
import styles from './GallerModal.module.scss';
import { GalleryItem } from '../../types/GalleryItem';

interface Props {
  item: GalleryItem;
  onClose: () => void;
}

const GalleryModal: React.FC<Props> = ({ item, onClose }) => {
  return (
    <div className={styles.backdrop} onClick={onClose}>
      <div
        className={styles.modal}
        onClick={e => e.stopPropagation()}
      >
        <button className={styles.close} onClick={onClose}>×</button>

        {item.type === 'image' ? (
          <img className={styles.media} src={item.url} alt={item.title} />
        ) : (
          <video className={styles.media} src={item.url} controls />
        )}

        <div className={styles.details}>
          <h2>{item.title}</h2>
          <p>{item.description}</p>
        </div>
      </div>
    </div>
  );
};

export default GalleryModal;
