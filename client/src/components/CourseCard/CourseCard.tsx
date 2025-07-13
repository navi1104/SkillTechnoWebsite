import React from 'react';
import styles from './CourseCard.module.scss';

import { Link } from 'react-router-dom';

interface CourseCardProps {
  title: string;
  mode: 'Offline' | 'Online';
    imageURL: string;
}

const CourseCard: React.FC<CourseCardProps> = ({ title, mode,imageURL }) => {
  return (
    <Link to="/course-page" className={styles.card}>
      <img src={imageURL} alt={title} />
      <div className={styles.content}>
        <h3>{title}</h3>
        <span className={styles.mode}>{mode} Training</span>
      </div>
    </Link>
  );
};

export default CourseCard;
