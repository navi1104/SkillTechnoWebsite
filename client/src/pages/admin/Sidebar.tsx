import React from 'react';
import { NavLink } from 'react-router-dom';
import styles from './Sidebar.module.scss';

const Sidebar = () => {
  return (
    <div className={styles.sidebar}>
      <h2>Admin Panel</h2>
      <nav>
        <NavLink to="/admin/client-logos" className={({ isActive }) => isActive ? styles.active : ''}>Client Logos</NavLink>
        <NavLink to="/admin/blogs" className={({ isActive }) => isActive ? styles.active : ''}>Blog Uploader</NavLink>
        <NavLink to="/admin/gallery" className={({ isActive }) => isActive ? styles.active : ''}>Gallery Uploader</NavLink>
        <NavLink to="/admin/jobs" className={({ isActive }) => isActive ? styles.active : ''}>Job Listings</NavLink>
        <NavLink to="/admin/course-manager" className={({ isActive }) => isActive ? styles.active : ''}>Course Manager</NavLink>
      </nav>
    </div>
  );
};

export default Sidebar;
