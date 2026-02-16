import React, { useEffect, useState, useRef } from 'react';
import styles from './Training.module.scss';
import { Link, useLocation } from 'react-router-dom';
import { collection, onSnapshot } from 'firebase/firestore';
import { db } from '../firebase/firebase';
import { Course } from '../types/Course';

const Training = () => {
  const location = useLocation();
  const coursesRef = useRef<HTMLDivElement>(null);
  const [offlineCourses, setOfflineCourses] = useState<Course[]>([]);
  const [onlineCourses, setOnlineCourses] = useState<Course[]>([]);
  const [activeTab, setActiveTab] = useState<'all' | 'offline' | 'online'>('all');
  const [visibleSections, setVisibleSections] = useState<string[]>([]);
  
  const heroRef = useRef<HTMLDivElement>(null);
  const featuresRef = useRef<HTMLDivElement>(null);

  // Scroll to courses section if navigating from CourseInfo
  useEffect(() => {
    if (location.state?.scrollToCourses && coursesRef.current) {
      setTimeout(() => {
        coursesRef.current?.scrollIntoView({ 
          behavior: 'smooth',
          block: 'start'
        });
      }, 100);
    }
  }, [location]);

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

  // Intersection Observer for scroll animations
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          const sectionName = entry.target.getAttribute('data-section');
          if (entry.isIntersecting && sectionName && !visibleSections.includes(sectionName)) {
            setVisibleSections((prev) => [...prev, sectionName]);
          }
        });
      },
      { threshold: 0.2 }
    );

    [heroRef, featuresRef, coursesRef].forEach((ref) => {
      if (ref.current) observer.observe(ref.current);
    });

    return () => {
      [heroRef, featuresRef, coursesRef].forEach((ref) => {
        if (ref.current) observer.unobserve(ref.current);
      });
    };
  }, [visibleSections]);

  // Smooth scroll to courses section
  const scrollToCourses = () => {
    coursesRef.current?.scrollIntoView({ 
      behavior: 'smooth',
      block: 'start'
    });
  };

  const allCourses = [...offlineCourses, ...onlineCourses];
  const displayCourses = activeTab === 'all' 
    ? allCourses 
    : activeTab === 'offline' 
    ? offlineCourses 
    : onlineCourses;

  const features = [
    {
      icon: '👨‍🏫',
      title: 'Expert Trainers',
      description: 'Learn from industry professionals with years of real-world experience'
    },
    {
      icon: '📚',
      title: 'Comprehensive Curriculum',
      description: 'Structured courses designed to take you from beginner to expert'
    },
    {
      icon: '🎯',
      title: 'Practical Approach',
      description: 'Hands-on training with real projects and case studies'
    },
    {
      icon: '🏆',
      title: 'Certification',
      description: 'Industry-recognized certificates to boost your career prospects'
    },
    {
      icon: '💼',
      title: 'Career Support',
      description: 'Job placement assistance and interview preparation'
    },
    {
      icon: '🌐',
      title: 'Flexible Learning',
      description: 'Choose between online, offline, or hybrid learning modes'
    }
  ];

  const stats = [
    { number: '12,000+', label: 'Students Trained' },
    { number: '50+', label: 'Courses Offered' },
    { number: '98%', label: 'Success Rate' },
    { number: '15+', label: 'Years Experience' }
  ];

  return (
    <div className={styles.trainingPage}>
      {/* Hero Section */}
      <section 
        className={`${styles.hero} ${visibleSections.includes('hero') ? styles.visible : ''}`}
        ref={heroRef}
        data-section="hero"
      >
        {/* Decorative Images */}
        <div className={`${styles.heroDecorImage} ${styles.decorImage1}`}></div>
        <div className={`${styles.heroDecorImage} ${styles.decorImage2}`}></div>
        <div className={`${styles.heroDecorImage} ${styles.decorImage3}`}></div>
        <div className={`${styles.heroDecorImage} ${styles.decorImage4}`}></div>
        
        <div className={styles.heroContent}>
          <span className={styles.heroLabel}>Professional Training Programs</span>
          <h1>Master New Skills, <span className={styles.highlight}>Transform Your Career</span></h1>
          <p>
            Choose from our comprehensive range of training programs designed to help you 
            excel in your field. From language proficiency to corporate skills, we offer 
            expert-led courses that deliver real results.
          </p>
          <div className={styles.heroButtons}>
            <button onClick={scrollToCourses} className={styles.ctaBtnPrimary}>
              Browse Courses
              <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
                <path d="M4 10H16M16 10L11 5M16 10L11 15" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </button>
            <Link to="/contact-us" className={styles.ctaBtnSecondary}>
              Contact Us
            </Link>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className={styles.statsSection}>
        <div className={styles.statsGrid}>
          {stats.map((stat, index) => (
            <div key={index} className={styles.statBox}>
              <div className={styles.statNumber}>{stat.number}</div>
              <div className={styles.statLabel}>{stat.label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Features Section */}
      <section 
        className={`${styles.features} ${visibleSections.includes('features') ? styles.visible : ''}`}
        ref={featuresRef}
        data-section="features"
      >
        <div className={styles.container}>
          <div className={styles.sectionHeader}>
            <span className={styles.sectionLabel}>Why Choose Us</span>
            <h2>Excellence in Every Aspect</h2>
            <p>We provide world-class training with a focus on practical skills and career advancement</p>
          </div>

          <div className={styles.featuresGrid}>
            {features.map((feature, index) => (
              <div key={index} className={styles.featureCard}>
                <div className={styles.featureIcon}>{feature.icon}</div>
                <h3>{feature.title}</h3>
                <p>{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Courses Section */}
      <section 
        id="courses"
        className={`${styles.coursesSection} ${visibleSections.includes('courses') ? styles.visible : ''}`}
        ref={coursesRef}
        data-section="courses"
      >
        <div className={styles.container}>
          <div className={styles.sectionHeader}>
            <span className={styles.sectionLabel}>Our Programs</span>
            <h2>Explore Our Training Courses</h2>
            <p>Choose from our diverse range of professional training programs</p>
          </div>

          {/* Filter Tabs */}
          <div className={styles.filterTabs}>
            <button 
              className={`${styles.tab} ${activeTab === 'all' ? styles.active : ''}`}
              onClick={() => setActiveTab('all')}
            >
              All Courses
            </button>
            <button 
              className={`${styles.tab} ${activeTab === 'offline' ? styles.active : ''}`}
              onClick={() => setActiveTab('offline')}
            >
              Offline Training
            </button>
            <button 
              className={`${styles.tab} ${activeTab === 'online' ? styles.active : ''}`}
              onClick={() => setActiveTab('online')}
            >
              Online Only
            </button>
          </div>

          {/* Courses Grid */}
          <div className={styles.coursesGrid}>
            {displayCourses.length > 0 ? (
              displayCourses.map((course) => (
                <Link 
                  to={`/course-info/${course.id}`} 
                  key={course.id} 
                  className={styles.courseCard}
                >
                  <div className={styles.imageWrapper}>
                    <img src={course.imageUrl} alt={course.name} />
                    <div className={styles.modeBadge}>
                      {course.mode}
                    </div>
                  </div>
                  <div className={styles.courseContent}>
                    <h3>{course.name}</h3>
                    <div className={styles.courseFooter}>
                      <span className={styles.learnMore}>
                        Learn More
                        <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                          <path d="M3 8H13M13 8L9 4M13 8L9 12" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                        </svg>
                      </span>
                    </div>
                  </div>
                </Link>
              ))
            ) : (
              <div className={styles.emptyState}>
                <div className={styles.emptyIcon}>📚</div>
                <h3>No courses available</h3>
                <p>Check back soon for new courses in this category</p>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className={styles.ctaSection}>
        <div className={styles.ctaContent}>
          <h2>Ready to Start Your Learning Journey?</h2>
          <p>Join thousands of successful students who have transformed their careers with our training programs</p>
          <Link to="/contact-us" className={styles.ctaBtn}>
            Get Started Today
            <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
              <path d="M4 10H16M16 10L11 5M16 10L11 15" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </Link>
        </div>
      </section>
    </div>
  );
};

export default Training;