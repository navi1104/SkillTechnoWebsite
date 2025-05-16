import React from 'react';
import styles from './Home.module.scss';
import { Link } from 'react-router-dom';

const Home = () => {
  return (
    <div className={styles.home}>
      {/* Hero Section */}
      <section className={styles.hero}>
        <div className={styles.heroContent}>
          <h1>Empowering Skills, Elevating Careers</h1>
          <p>India’s premium training and staffing partner, trusted by students and companies alike.</p>
          <Link to="/contact-us" className={styles.ctaBtn}>Get in Touch</Link>
        </div>
      </section>

      {/* Services Section */}
      <section className={styles.services}>
        <h2>What We Offer</h2>
        <div className={styles.cards}>
          <div className={styles.card}>
            <h3>Training</h3>
            <p>Expert coaching in Spoken English, IELTS, Hindi, Corporate Skills & more.</p>
          </div>
          <div className={styles.card}>
            <h3>Staffing Solutions</h3>
            <p>Elite manpower solutions for corporates looking for reliable talent.</p>
          </div>
          <div className={styles.card}>
            <h3>Career Development</h3>
            <p>Mock interviews, resume polishing, and personalized job readiness programs.</p>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className={styles.testimonials}>
        <h2>What People Say</h2>
        <div className={styles.testimonialList}>
          <div className={styles.testimonial}>
            <p>"Skill Techno helped me crack IELTS in my first attempt. Super professional and friendly trainers!"</p>
            <span>— Aishwarya R, Student</span>
          </div>
          <div className={styles.testimonial}>
            <p>"We hired multiple resources through them. Their turnaround and quality is top-notch."</p>
            <span>— Vignesh K, HR, TechCorp</span>
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className={styles.ctaSection}>
        <h2>Ready to Level Up?</h2>
        <p>Join 10,000+ learners and companies who trust Skill Techno to build their future.</p>
        <Link to="/contact-us" className={styles.ctaBtn}>Contact Us</Link>
      </section>
    </div>
  );
};

export default Home;
