import React, { useEffect } from 'react';
import styles from './ManpowerServices.module.scss';
import { FaUserTie, FaUsersCog, FaChartLine } from 'react-icons/fa';
import AOS from 'aos';
import 'aos/dist/aos.css';
import ClientScroller from '../components/ClientScroller/ClientScroller';
import { Link } from 'react-router-dom';


const ManpowerServices = () => {
useEffect(() => {
AOS.init({ duration: 1000, once: true });
}, []);

return (
<div className={styles.page}>
<section className={styles.hero}>
<div className={styles.heroContent} data-aos="fade-up">
<h1>Elite Manpower Solutions</h1>
<p>
Crafted for institutions seeking the exceptional. We don’t just hire — we empower.
</p>
</div>
</section>


  <section className={styles.intro} data-aos="fade-up">
    <h2>Why Choose Us</h2>
    <p>
      We specialize in placing top-tier professionals across industries. Our approach blends
      industry insight, a curated network, and an old-world ethic of trust and excellence.
    </p>
  </section>

  <section className={styles.servicesGrid}>
    <div className={styles.card} data-aos="fade-right">
      <div className={styles.iconBox}>
        <FaUserTie />
      </div>
      <h3>Executive Search</h3>
      <p>Identifying and placing visionary leadership that transforms organizations.</p>
    </div>

    <div className={styles.card} data-aos="fade-up">
      <div className={styles.iconBox}>
        <FaUsersCog />
      </div>
      <h3>Talent Acquisition</h3>
      <p>Comprehensive hiring solutions tailored to your business growth stage.</p>
    </div>

    <div className={styles.card} data-aos="fade-left">
      <div className={styles.iconBox}>
        <FaChartLine />
      </div>
      <h3>Workforce Consulting</h3>
      <p>Aligning human capital with business strategy for sustainable impact.</p>
    </div>
  </section>

  <ClientScroller/>

  <section className={styles.closing} data-aos="zoom-in">
    <h2>Work With the Best</h2>
    <p>
      Let’s elevate your workforce. We work discreetly, efficiently, and with unmatched
      professionalism.
    </p>

    <Link to="/contact-us" className={styles.closing}><button

    >Get in Touch</button></Link>
    
  </section>
</div>
);
};

export default ManpowerServices;