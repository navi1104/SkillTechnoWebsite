import React, { useEffect, useState } from 'react';
import styles from './CourseInfo.module.scss';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { doc, getDoc } from 'firebase/firestore';
import { db } from '../firebase/firebase';
import { Course } from '../types/Course';

const CourseInfo = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const [course, setCourse] = useState<Course | null>(null);
  const [loading, setLoading] = useState(true);

  const handleBackToCourses = () => {
    navigate('/training', { state: { scrollToCourses: true } });
  };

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
    return (
      <div className={styles.loadingContainer}>
        <div className={styles.spinner}></div>
      </div>
    );
  }

  if (!course) {
    return (
      <div className={styles.errorContainer}>
        <h2>Course Not Found</h2>
        <p>The course you're looking for doesn't exist.</p>
        <Link to="/training" className={styles.backButton}>Back to Training</Link>
      </div>
    );
  }

  return (
    <div className={styles.courseInfo}>
      {/* Hero Section */}
      <section className={styles.hero}>
        <div className={styles.heroContainer}>
          <button onClick={handleBackToCourses} className={styles.backButton}>
            ← Back to All Courses
          </button>
          <div className={styles.heroContent}>
            <span className={styles.modeBadge}>{course.mode}</span>
            <h1>{course.name}</h1>
            <div className={styles.metaInfo}>
              <span className={styles.duration}>Duration: {course.duration}</span>
            </div>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <section className={styles.mainSection}>
        <div className={styles.contentContainer}>
          {/* Image */}
          <div className={styles.imageSection}>
            <img src={course.imageUrl} alt={course.name} />
          </div>

          {/* Course Details */}
          <div className={styles.detailsSection}>
            <h2>About This Course</h2>
            <p className={styles.description}>{course.description}</p>

            <div className={styles.highlights}>
              <h3>Course Highlights</h3>
              <ul>
                <li>Expert-led instruction</li>
                <li>Hands-on practical training</li>
                <li>Industry-recognized certification</li>
                <li>Flexible learning schedule</li>
                <li>Lifetime access to materials</li>
                <li>Career placement support</li>
              </ul>
            </div>

            <Link to="/contact-us" className={styles.enrollButton}>
              Enroll Now
            </Link>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className={styles.ctaSection}>
        <div className={styles.ctaContainer}>
          <h2>Ready to Get Started?</h2>
          <p>Take the first step towards transforming your career</p>
          <div className={styles.ctaButtons}>
            <Link to="/contact-us" className={styles.primaryCta}>Contact Us</Link>
            <Link to="/training" className={styles.secondaryCta}>View All Courses</Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default CourseInfo;