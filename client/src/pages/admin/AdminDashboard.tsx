import React from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import Sidebar from './Sidebar';
import ClientLogos from './ClientLogos';
import BlogList from './BlogList';
import GalleryUploader from './GalleryList';
import JobListings from './JobListings';
import styles from './AdminDashboard.module.scss';
import CourseManager from './CourseManager';

const AdminDashboard = () => {
  return (
    <div className={styles.dashboard}>
      <Sidebar />
      <div className={styles.content}>
        <Routes>
          <Route path="/" element={<Navigate to="client-logos" />} />
          <Route path="client-logos" element={<ClientLogos />} />
          <Route path="blogs" element={<BlogList />} />
          <Route path="gallery" element={<GalleryUploader />} />
          <Route path="jobs" element={<JobListings />} />
          <Route path="course-manager" element={<CourseManager />} />
        </Routes>
      </div>
    </div>
  );
};

export default AdminDashboard;
