import React, { useEffect } from 'react';
import styles from './AboutUs.module.scss';
import leaderImage from '../assets/images/skill-techno-founder.jpg';
import AOS from 'aos';
import 'aos/dist/aos.css';

const AboutUs = () => {
  useEffect(() => {
    AOS.init({ duration: 1200, once: true, easing: 'ease-out-cubic' });
  }, []);

  const values = [
    {
      title: 'Excellence',
      description: 'Unwavering commitment to quality in every interaction',
      icon: '✦'
    },
    {
      title: 'Integrity',
      description: 'Built on trust, transparency, and ethical practices',
      icon: '◆'
    },
    {
      title: 'Innovation',
      description: 'Modern solutions with timeless educational values',
      icon: '◈'
    },
    {
      title: 'Impact',
      description: 'Transforming potential into measurable success',
      icon: '✧'
    }
  ];

  const milestones = [
    { number: '10+', label: 'Years of Excellence' },
    { number: '5000+', label: 'Lives Transformed' },
    { number: '200+', label: 'Corporate Partners' },
    { number: '98%', label: 'Success Rate' }
  ];

  return (
    <div className={styles.aboutUs}>
      {/* Hero Section */}
      <section className={styles.hero}>
        <div className={styles.heroOverlay}></div>
        <div className={styles.heroContent} data-aos="fade-up">
          <span className={styles.heroLabel}>Our Story</span>
          <h1>Building Futures Through Excellence</h1>
          <p>
            At Skill Techno, we redefine what it means to be a training and staffing partner. 
            For over a decade, we've guided individuals and empowered companies through world-class 
            coaching and reliable talent acquisition.
          </p>
        </div>
        <div className={styles.heroDecor}></div>
      </section>

      {/* Mission & Vision */}
      <section className={styles.missionVision}>
        <div className={styles.container}>
          <div className={styles.missionCard} data-aos="fade-right">
            <div className={styles.cardIcon}>
              <svg width="48" height="48" viewBox="0 0 48 48" fill="none">
                <path d="M24 4L6 14L24 24L42 14L24 4Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                <path d="M6 24L24 34L42 24" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                <path d="M6 34L24 44L42 34" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </div>
            <h3>Our Mission</h3>
            <p>
              To cultivate confident, career-ready individuals through authentic, results-driven training. 
              We partner with organizations to meet their staffing needs with precision, professionalism, 
              and purpose.
            </p>
          </div>

          <div className={styles.missionCard} data-aos="fade-left" data-aos-delay="100">
            <div className={styles.cardIcon}>
              <svg width="48" height="48" viewBox="0 0 48 48" fill="none">
                <circle cx="24" cy="24" r="18" stroke="currentColor" strokeWidth="2"/>
                <path d="M24 6V24L34 34" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
              </svg>
            </div>
            <h3>Our Vision</h3>
            <p>
              To be the most trusted name in skill development and talent solutions—recognized for 
              transforming lives, strengthening organizations, and setting new standards of excellence 
              in education and staffing.
            </p>
          </div>
        </div>
      </section>

      {/* Founder Section */}
      <section className={styles.founderSection}>
        <div className={styles.container}>
          <div className={styles.founderGrid}>
            <div className={styles.imageWrapper} data-aos="fade-right">
              <div className={styles.imageFrame}>
                <img src={leaderImage} alt="Kamala Subramaniam - Founder, Skill Techno" />
              </div>
              <div className={styles.imageDecor}></div>
            </div>

            <div className={styles.founderContent} data-aos="fade-left" data-aos-delay="200">
              <span className={styles.sectionLabel}>Leadership</span>
              <h2>Meet Our Founder</h2>
              <div className={styles.founderName}>Kamala Subramaniam</div>
              <div className={styles.founderTitle}>Founder & Chief Visionary</div>
              
              <p>
                An accomplished educator and visionary leader, Kamala Subramaniam founded Skill Techno 
                with a singular purpose—to bridge the gap between potential and performance.
              </p>
              
              <p>
                With a reputation for discipline, grace, and excellence, she has curated an institution 
                that reflects timeless values with modern relevance. Her unwavering commitment to quality, 
                care for learners, and strong corporate ethics continues to shape the success of Skill Techno.
              </p>

              <div className={styles.quote}>
                <div className={styles.quoteIcon}>"</div>
                <p>Excellence is not a destination—it's a journey we undertake with every student, 
                every partner, every day.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className={styles.valuesSection}>
        <div className={styles.container}>
          <div className={styles.valuesHeader} data-aos="fade-up">
            <span className={styles.sectionLabel}>What Drives Us</span>
            <h2>Our Core Values</h2>
            <p>The principles that guide every decision, every program, and every partnership</p>
          </div>

          <div className={styles.valuesGrid}>
            {values.map((value, index) => (
              <div 
                key={index}
                className={styles.valueCard} 
                data-aos="fade-up"
                data-aos-delay={index * 100}
              >
                <div className={styles.valueIcon}>{value.icon}</div>
                <h4>{value.title}</h4>
                <p>{value.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Milestones Section */}
      <section className={styles.milestonesSection}>
        <div className={styles.container}>
          <div className={styles.milestonesHeader} data-aos="fade-up">
            <span className={styles.sectionLabel}>Our Journey</span>
            <h2>A Decade of Impact</h2>
          </div>

          <div className={styles.milestonesGrid}>
            {milestones.map((milestone, index) => (
              <div 
                key={index}
                className={styles.milestone} 
                data-aos="zoom-in"
                data-aos-delay={index * 100}
              >
                <div className={styles.milestoneNumber}>{milestone.number}</div>
                <div className={styles.milestoneLabel}>{milestone.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Commitment Section */}
      <section className={styles.commitmentSection}>
        <div className={styles.container}>
          <div className={styles.commitmentContent} data-aos="zoom-in">
            <h2>Our Commitment to You</h2>
            <p>
              Every program, every placement, and every promise is made to endure. We don't just 
              train—we transform. We don't just hire—we empower. At Skill Techno, your success 
              is our legacy.
            </p>
            <div className={styles.commitmentSignature}>
              <span>— The Skill Techno Team</span>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default AboutUs;