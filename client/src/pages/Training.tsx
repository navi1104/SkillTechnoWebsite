import React, { useEffect, useState } from 'react';
import styles from './Training.module.scss';
import { Link } from 'react-router-dom';
import { collection, onSnapshot } from 'firebase/firestore';
import { db } from '../firebase/firebase';
import { Course } from '../types/Course'; // assumes you have type definitions

const Training = () => {
  const [offlineCourses, setOfflineCourses] = useState<Course[]>([]);
  const [onlineCourses, setOnlineCourses] = useState<Course[]>([]);

  useEffect(() => {
    const unsub = onSnapshot(collection(db, 'courses'), (snapshot) => {
      const data = snapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data(),
      })) as Course[];

      const offline = data.filter(c => c.mode === 'Offline' || c.mode === 'Offline & Online');
      const online = data.filter(c => c.mode === 'Online');

      setOfflineCourses(offline);
      setOnlineCourses(online);
    });

    return () => unsub();
  }, []);

  return (
    <div className={styles.trainingPage}>
      <div className={styles.section}>
        <h1>Offline Coaching</h1>
        <div className={styles.divider}></div>
        <div className={styles.cardGrid}>
          {offlineCourses.map(course => (
            <Link to={`/course-info/${course.id}`} key={course.id} className={styles.courseCard}>
              <div className={styles.imageWrapper}>
                <img src={course.imageUrl} alt={course.name} />
              </div>
              <div className={styles.content}>
                <h2>{course.name}</h2>
                <p>{course.mode} Mode</p>
              </div>
            </Link>
          ))}
        </div>
      </div>

      <div className={styles.section}>
        <h1>Online Only Courses</h1>
        <div className={styles.divider}></div>
        <div className={styles.cardGrid}>
          {onlineCourses.map(course => (
            <Link to={`/course-info/${course.id}`} key={course.id} className={styles.courseCard}>
              <div className={styles.imageWrapper}>
                <img src={course.imageUrl} alt={course.name} />
              </div>
              <div className={styles.content}>
                <h2>{course.name}</h2>
                <p>{course.mode} Mode</p>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Training;
