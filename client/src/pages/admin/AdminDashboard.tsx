import React from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import Sidebar from './Sidebar';
import ClientLogos from './ClientLogos';
import BlogUploader from './BlogUploader';
import GalleryUploader from './GalleryUploader';
import JobListings from './JobListings';
import styles from './AdminDashboard.module.scss';

const AdminDashboard = () => {
  return (
    <div className={styles.dashboard}>
      <Sidebar />
      <div className={styles.content}>
        <Routes>
          <Route path="/" element={<Navigate to="client-logos" />} />
          <Route path="client-logos" element={<ClientLogos />} />
          <Route path="blogs" element={<BlogUploader />} />
          <Route path="gallery" element={<GalleryUploader />} />
          <Route path="jobs" element={<JobListings />} />
        </Routes>
      </div>
    </div>
  );
};

export default AdminDashboard;
