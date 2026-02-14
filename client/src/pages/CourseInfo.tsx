import React, { useEffect, useState } from 'react';
import styles from './CourseInfo.module.scss';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { doc, getDoc } from 'firebase/firestore';
import { db } from '../firebase/firebase';
import { Course } from '../types/Course';

const CourseInfo: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const [course, setCourse] = useState<Course | null>(null);
  const [loading, setLoading] = useState(true);
  const [imageLoaded, setImageLoaded] = useState(false);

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

  // Scroll to top on mount
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
    
    // Ensure proper mobile viewport behavior
    const viewport = document.querySelector('meta[name="viewport"]');
    if (viewport) {
      viewport.setAttribute('content', 'width=device-width, initial-scale=1, maximum-scale=5, user-scalable=yes');
    }
  }, []);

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
        <p>The course you're looking for doesn't exist or may have been removed.</p>
        <Link to="/training" className={styles.backButton}>
          Back to Training
        </Link>
      </div>
    );
  }

  return (
    <div className={styles.courseInfo}>
      {/* Hero Section */}
      <section className={styles.hero}>
        <div className={styles.heroContainer}>
          <button 
            onClick={() => navigate('/training')} 
            className={styles.backButton}
            aria-label="Go back to all courses"
          >
            Back to All Courses
          </button>
          
          <div className={styles.heroContent}>
            <span className={styles.modeBadge}>{course.mode}</span>
            <h1>{course.name}</h1>
            <div className={styles.metaInfo}>
              <span className={styles.duration}>{course.duration}</span>
            </div>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <section className={styles.mainSection}>
        <div className={styles.contentContainer}>
          {/* Image */}
          <div className={styles.imageSection}>
            <img 
              src={course.imageUrl} 
              alt={course.name}
              loading="lazy"
              onLoad={() => setImageLoaded(true)}
              style={{ opacity: imageLoaded ? 1 : 0, transition: 'opacity 0.3s ease' }}
            />
          </div>

          {/* Course Details */}
          <div className={styles.detailsSection}>
            <h2>About This Course</h2>
            <p className={styles.description}>{course.description}</p>

            <div className={styles.highlights}>
              <h3>Course Highlights</h3>
              <ul>
                <li>Expert-led instruction from industry professionals</li>
                <li>Hands-on practical training with real-world projects</li>
                <li>Industry-recognized certification upon completion</li>
                <li>Flexible learning schedule to fit your lifestyle</li>
                <li>Lifetime access to course materials and updates</li>
                <li>Dedicated career placement and mentorship support</li>
              </ul>
            </div>

            <Link to="/contact-us" className={styles.enrollButton}>
              <span>Enroll Now</span>
            </Link>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className={styles.ctaSection}>
        <div className={styles.ctaContainer}>
          <h2>Ready to Get Started?</h2>
          <p>Take the first step towards transforming your career with expert-led training</p>
          <div className={styles.ctaButtons}>
            <Link to="/contact-us" className={styles.primaryCta}>
              <span>Contact Us</span>
            </Link>
            <Link to="/training" className={styles.secondaryCta}>
              <span>View All Courses</span>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default CourseInfo;