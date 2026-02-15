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
          best job placement services, leading language training, career development programs, interview coaching,
          skill development courses, soft skills training, professional corporate workshops, campus training Chennai,
          staffing agency Chennai, trusted recruitment consultants, comprehensive language coaching.
        </p>
      </div>

      {/* Main Footer Content */}
      <div className={styles.container}>
        <div className={styles.footerGrid}>
          {/* Company Info */}
          <div className={styles.column}>
            <h3 className={styles.columnTitle}>Skill Techno</h3>
            <p className={styles.tagline}>
              Empowering careers through excellence in training and strategic staffing solutions.
            </p>
            <div className={styles.socialLinks}>
              <a
                href="https://www.facebook.com/skilltechnohr/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Facebook"
                className={styles.socialIcon}
              >
                <FaFacebookF />
              </a>
              <a
                href="https://www.linkedin.com/company/skill-techno-chennai"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
                className={styles.socialIcon}
              >
                <FaLinkedinIn />
              </a>
              <a
                href="https://www.youtube.com/channel/UC123456789"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="YouTube"
                className={styles.socialIcon}
              >
                <FaYoutube />
              </a>
              <a
                href="https://www.instagram.com/skilltechno"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
                className={styles.socialIcon}
              >
                <FaInstagram />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div className={styles.column}>
            <h3 className={styles.columnTitle}>Quick Links</h3>
            <ul className={styles.linkList}>
              <li><Link to="/">Home</Link></li>
              <li><Link to="/about-us">About Us</Link></li>
              <li><Link to="/training">Training</Link></li>
              <li><Link to="/manpower-services">Manpower Services</Link></li>
              <li><Link to="/study-abroad">Study Abroad</Link></li>
              <li><Link to="/careers">Careers</Link></li>
            </ul>
          </div>

          {/* Services */}
          <div className={styles.column}>
            <h3 className={styles.columnTitle}>Our Services</h3>
            <ul className={styles.linkList}>
              <li><Link to="/training">Spoken English</Link></li>
              <li><Link to="/training">IELTS Coaching</Link></li>
              <li><Link to="/training">Corporate Training</Link></li>
              <li><Link to="/manpower-services">Staffing Solutions</Link></li>
              <li><Link to="/blogs">Blog</Link></li>
              <li><Link to="/contact-us">Contact Us</Link></li>
            </ul>
          </div>

          {/* Contact Info */}
          <div className={styles.column}>
            <h3 className={styles.columnTitle}>Get in Touch</h3>
            <ul className={styles.contactList}>
              <li>
                <FaMapMarkerAlt className={styles.contactIcon} />
                <div>
                  <strong>Skill Techno</strong><br />
                  37C, Ground Floor, Vikas Plaza<br />
                  Velachery Tambaram Main Road<br />
                  Vijayanagar, Velachery<br />
                  Chennai - 600042
                </div>
              </li>
              <li>
                <FaPhone className={styles.contactIcon} />
                <div>
                  <a href="tel:9940613437">9940613437</a>,{' '}
                  <a href="tel:9840531349">9840531349</a>
                </div>
              </li>
              <li>
                <FaEnvelope className={styles.contactIcon} />
                <div>
                  <a href="mailto:support@skilltechno.com">
                    support@skilltechno.com
                  </a>
                </div>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className={styles.bottomBar}>
        <div className={styles.container}>
          <div className={styles.bottomContent}>
            <p>&copy; {currentYear} Skill Techno. All rights reserved.</p>
            {/* <div className={styles.bottomLinks}>
              <Link to="/privacy-policy">Privacy Policy</Link>
              <span className={styles.separator}>•</span>
              <Link to="/terms-of-service">Terms of Service</Link>
            </div> */}
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;