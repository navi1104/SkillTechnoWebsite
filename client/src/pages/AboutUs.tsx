import React from 'react';
import styles from './AboutUs.module.scss';
import leaderImage from '../assets/images/skill-techno-founder.jpg'; // Replace with actual path

const AboutUs = () => {
  return (
    <div className={styles.aboutUs}>
      {/* Hero Section */}
      <section className={styles.hero}>
        <div className={styles.content}>
          <h1>About Skill Techno</h1>
          <p>
            At Skill Techno, we redefine what it means to be a training and staffing partner. For over a decade, we’ve guided individuals and empowered companies through world-class coaching and reliable talent acquisition. Our premium offerings include Spoken English, IELTS, Hindi, Corporate Training, and customized staffing solutions — delivered with integrity, precision, and a passion for excellence.
          </p>
        </div>
      </section>

      {/* Founder Section */}
      <section className={styles.leaderSection}>
        <div className={styles.imageWrapper}>
          <img src={leaderImage} alt="Kamala Subramaniam - Founder, Skill Techno" />
        </div>
        <div className={styles.text}>
          <h2>Meet Our Founder</h2>
          <p>
            <strong>Kamala Subramaniam</strong>, an accomplished educator and visionary leader, founded Skill Techno with a singular purpose — to bridge the gap between potential and performance. With a reputation for discipline, grace, and excellence, she has curated an institution that reflects timeless values with modern relevance. Her unwavering commitment to quality, care for learners, and strong corporate ethics continues to shape the success of Skill Techno.
          </p>
        </div>
      </section>

      {/* Mission Section */}
      <section className={styles.mission}>
        <h2>Our Mission</h2>
        <p>
          Our mission is to cultivate confident, career-ready individuals through authentic, results-driven training. We partner with organizations to meet their staffing needs with precision, professionalism, and purpose. At Skill Techno, every program, every placement, and every promise is made to endure.
        </p>
      </section>
    </div>
  );
};

export default AboutUs;
