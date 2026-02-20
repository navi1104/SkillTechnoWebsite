import React, { useEffect } from 'react';
import styles from './ManpowerServices.module.scss';
import { FaUserTie, FaUsersCog, FaChartLine, FaAward, FaHandshake, FaClock, FaCheckCircle } from 'react-icons/fa';
import AOS from 'aos';
import 'aos/dist/aos.css';
import { Link } from 'react-router-dom';

const ManpowerServices = () => {
  useEffect(() => {
    AOS.init({ duration: 1200, once: true, easing: 'ease-out-cubic' });
  }, []);

  const services = [
    {
      icon: <FaUserTie />,
      title: 'Executive Search',
      description: 'Identifying and placing visionary leadership that transforms organizations.',
      delay: 0
    },
    {
      icon: <FaUsersCog />,
      title: 'Talent Acquisition',
      description: 'Comprehensive hiring solutions tailored to your business growth stage.',
      delay: 100
    },
    {
      icon: <FaChartLine />,
      title: 'Workforce Consulting',
      description: 'Aligning human capital with business strategy for sustainable long-term organizational impact.',
      delay: 200
    }
  ];

  return (
    <div className={styles.page}>
      {/* Hero Section */}
      <section className={styles.hero}>
        <div className={styles.heroOverlay}></div>
        <div className={styles.heroContent} data-aos="fade-up" data-aos-delay="200">
          <div className={styles.heroLabel}>Manpower Excellence</div>
          <h1>Elite Talent Solutions for Visionary Organizations</h1>
          <p>
            We don't just fill positions—we architect teams that drive transformation. 
            Trusted by industry leaders to deliver exceptional talent with precision and discretion.
          </p>
          <div className={styles.heroStats} data-aos="fade-up" data-aos-delay="400">
            <div className={styles.stat}>
              <span className={styles.statNumber}>500+</span>
              <span className={styles.statLabel}>Placements</span>
            </div>
            <div className={styles.stat}>
              <span className={styles.statNumber}>95%</span>
              <span className={styles.statLabel}>Retention Rate</span>
            </div>
            <div className={styles.stat}>
              <span className={styles.statNumber}>15+</span>
              <span className={styles.statLabel}>Years Experience</span>
            </div>
          </div>
        </div>
        <div className={styles.scrollIndicator}>
          <div className={styles.scrollMouse}></div>
        </div>
      </section>

      {/* Introduction Section */}
      <section className={styles.intro}>
        <div className={styles.introContent} data-aos="fade-up">
          <span className={styles.sectionLabel}>Our Approach</span>
          <h2>Excellence Through Partnership</h2>
          <p>
            We specialize in placing top-tier professionals across industries. Our approach blends 
            deep industry insight, a meticulously curated network, and an unwavering commitment to 
            trust and excellence. Every placement is a testament to our dedication to quality over quantity.
          </p>
        </div>
      </section>

      {/* Services Grid */}
      <section className={styles.servicesSection}>
        <div className={styles.servicesHeader} data-aos="fade-up">
          <span className={styles.sectionLabel}>What We Offer</span>
          <h2>Comprehensive Solutions</h2>
        </div>
        <div className={styles.servicesGrid}>
          {services.map((service, index) => (
            <div 
              key={index}
              className={styles.card} 
              data-aos="fade-up"
              data-aos-delay={service.delay}
            >
              <div className={styles.cardInner}>
                <div className={styles.iconBox}>
                  {service.icon}
                </div>
                <h3>{service.title}</h3>
                <p>{service.description}</p>
                <div className={styles.cardAccent}></div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Why Choose Us Section */}
      <section className={styles.whyChooseSection}>
        <div className={styles.whyChooseHeader} data-aos="fade-up">
          <span className={styles.sectionLabel}>Why Choose Us</span>
          <h2>What Sets Us Apart</h2>
          <p>Our commitment to excellence is reflected in every partnership we build</p>
        </div>
        <div className={styles.achievementsGrid}>
          <div className={styles.achievementCard} data-aos="fade-up" data-aos-delay="300">
            <div className={styles.achievementIcon}>
              <FaCheckCircle />
            </div>
            <h3>Industry Expertise</h3>
            <p>15+ years of deep domain knowledge across IT, Finance, Healthcare, and Manufacturing</p>
          </div>
          <div className={styles.achievementCard} data-aos="fade-up" data-aos-delay="100">
            <div className={styles.achievementIcon}>
              <FaHandshake />
            </div>
            <h3>Long-term Partnerships</h3>
            <p>95% client retention rate through consistent delivery and trusted relationships</p>
          </div>
          <div className={styles.achievementCard} data-aos="fade-up" data-aos-delay="200">
            <div className={styles.achievementIcon}>
              <FaClock />
            </div>
            <h3>Fast Turnaround</h3>
            <p>Average placement time of 15 days without compromising on candidate quality</p>
          </div>
          
        </div>
      </section>

      {/* Closing CTA */}
      <section className={styles.closing}>
        <div className={styles.closingContent} data-aos="zoom-in">
          <h2>Ready to Transform Your Workforce?</h2>
          <p>
            Let's build something exceptional together. We operate with discretion, 
            efficiency, and unmatched professionalism.
          </p>
          <Link to="/contact-us" className={styles.ctaLink}>
            <button className={styles.ctaButton}>
              <span>Start a Conversation</span>
              <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
                <path d="M4 10H16M16 10L11 5M16 10L11 15" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </button>
          </Link>
        </div>
      </section>
    </div>
  );
};

export default ManpowerServices;