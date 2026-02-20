import React from 'react';
import { Link } from 'react-router-dom';
import {
  FaFacebookF,
  FaLinkedinIn,
  FaYoutube,
  FaInstagram,
  FaPhone,
  FaEnvelope,
  FaMapMarkerAlt,
} from 'react-icons/fa';
import styles from './Footer.module.scss';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className={styles.footer}>
      {/* SEO Hidden Content */}
      <div className={styles.seoContent}>
        <h1>Skill Techno - Leading Training and Staffing Company in Velachery, Chennai</h1>
        <h2>Expert Spoken English, IELTS Coaching, Corporate Training, and Professional Staffing Solutions</h2>
        <p>
          Best training institute Chennai, top spoken English classes Velachery, affordable IELTS coaching Chennai,
          expert Hindi classes, corporate training experts, elite staffing solutions, premium manpower staffing,
          best job placement services, leading language training, career development programs.
        </p>
      </div>

      {/* Main Footer Content */}
      <div className={styles.footerMain}>
        <div className={styles.container}>
          <div className={styles.footerGrid}>
            {/* Company Info */}
            <div className={styles.footerColumn}>
              <h3>Skill Techno</h3>
              <p className={styles.description}>
                Empowering careers through excellence in training and strategic staffing solutions since 2008.
              </p>
              <div className={styles.socialIcons}>
                <a
                  href="https://www.facebook.com/skilltechnohr/"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Facebook"
                >
                  <FaFacebookF />
                </a>
                <a
                  href="https://www.linkedin.com/company/skill-techno-chennai"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LinkedIn"
                >
                  <FaLinkedinIn />
                </a>
                <a
                  href="https://www.youtube.com/channel/UC123456789"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="YouTube"
                >
                  <FaYoutube />
                </a>
                <a
                  href="https://www.instagram.com/skilltechno"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Instagram"
                >
                  <FaInstagram />
                </a>
              </div>
            </div>

            {/* Quick Links */}
            <div className={styles.footerColumn}>
              <h3>Quick Links</h3>
              <ul>
                <li><Link to="/">Home</Link></li>
                <li><Link to="/about-us">About Us</Link></li>
                <li><Link to="/training">Training</Link></li>
                <li><Link to="/manpower-services">Manpower Services</Link></li>
                <li><Link to="/careers">Careers</Link></li>
                <li><Link to="/blogs">Blog</Link></li>
              </ul>
            </div>

            {/* Services */}
            <div className={styles.footerColumn}>
              <h3>Our Services</h3>
              <ul>
                <li><Link to="/training">Spoken English</Link></li>
                <li><Link to="/training">IELTS Coaching</Link></li>
                <li><Link to="/training">Corporate Training</Link></li>
                <li><Link to="/manpower-services">Staffing Solutions</Link></li>
                <li><Link to="/study-abroad">Study Abroad</Link></li>
                <li><Link to="/contact-us">Contact Us</Link></li>
              </ul>
            </div>

            {/* Contact Info */}
            <div className={styles.footerColumn}>
              <h3>Contact Us</h3>
              <div className={styles.contactInfo}>
                <div className={styles.contactItem}>
                  <FaMapMarkerAlt />
                  <div>
                    <p>37C, Ground Floor, Vikas Plaza</p>
                    <p>Velachery, Chennai - 600042</p>
                  </div>
                </div>
                <div className={styles.contactItem}>
                  <FaPhone />
                  <div>
                    <p><a href="tel:9940613437">9940613437</a></p>
                    <p><a href="tel:9840531349">9840531349</a></p>
                  </div>
                </div>
                <div className={styles.contactItem}>
                  <FaEnvelope />
                  <div>
                    <p>
                      <a href="mailto:support@skilltechno.com">
                        support@skilltechno.com
                      </a>
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Google Map */}
          <div className={styles.mapSection}>
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3887.6238088889665!2d80.2182499!3d12.9744577!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3a5267f490c62d8b%3A0x782d3b9f4cef984f!2sSKILL%20TECHNO!5e0!3m2!1sen!2sin!4v1708444800000!5m2!1sen!2sin"
              width="100%"
              height="300"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Skill Techno Location"
            ></iframe>
          </div>
        </div>
      </div>

      {/* Bottom Bar - Centered */}
      <div className={styles.footerBottom}>
        <div className={styles.container}>
          <p>&copy; {currentYear} Skill Techno. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;