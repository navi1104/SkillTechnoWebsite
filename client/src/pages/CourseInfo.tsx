import React from 'react';
import styles from './CourseInfo.module.scss';
import { Link } from 'react-router-dom';

const CourseInfo = () => {
  const course = {
    name: 'IELTS Coaching',
    mode: 'Offline & Online',
    duration: '8 weeks',
    description: `
      Our IELTS coaching program is tailored to help students master Listening, Reading, Writing, and Speaking.
      With structured sessions, full-length mock tests, personalized feedback, and seasoned mentors, 
      our program ensures comprehensive preparation and confidence for your exam.
    `,
    imageUrl: 'https://images.unsplash.com/photo-1607746882042-944635dfe10e', // Sample Unsplash
  };

  return (
    <div className={styles.courseInfo}>
      <div className={styles.container}>
        <div className={styles.imageWrapper}>
          <img src={course.imageUrl} alt={course.name} />
        </div>
        <div className={styles.details}>
          <h1 className={styles.title}>{course.name}</h1>
          <div className={styles.divider} />
          <p className={styles.label}><span>Mode:</span> {course.mode}</p>
          <p className={styles.label}><span>Duration:</span> {course.duration}</p>
          <p className={styles.description}>{course.description}</p>
          <Link to="/contact-us" className={styles.enquireButton}>Enquire Now</Link>
        </div>
      </div>
    </div>
  );
};

export default CourseInfo;
