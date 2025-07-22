import React, { useEffect, useState } from 'react';
import styles from './CourseInfo.module.scss';
import { useParams, Link } from 'react-router-dom';
import { doc, getDoc } from 'firebase/firestore';
import { db } from '../firebase/firebase';
import { Course } from '../types/Course';// assuming you have this type

const CourseInfo = () => {
  const { id } = useParams<{ id: string }>();
  const [course, setCourse] = useState<Course | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!id) return;

    const fetchCourse = async () => {
      try {
        const docRef = doc(db, 'courses', id);
        const docSnap = await getDoc(docRef);

        if (docSnap.exists()) {
          setCourse({ id: docSnap.id, ...docSnap.data() } as Course);
        } else {
          console.error('Course not found');
        }
      } catch (error) {
        console.error('Error fetching course:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchCourse();
  }, [id]);

  if (loading) {
    return <p className={styles.loading}>Loading course details...</p>;
  }

  if (!course) {
    return <p className={styles.error}>Course not found.</p>;
  }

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
