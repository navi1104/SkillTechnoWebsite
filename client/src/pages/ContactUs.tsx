import React from 'react';
import styles from './ContactUs.module.scss';

const ContactUs = () => {
  return (
    <div className={styles.contactContainer}>
      <h1>Contact Us</h1>
      <p className={styles.subtitle}>We’d love to hear from you.</p>

      <div className={styles.contactContent}>
        <form className={styles.contactForm} onSubmit={(e) => e.preventDefault()}>
          <div className={styles.formGroup}>
            <label htmlFor="name">Name</label>
            <input type="text" id="name" placeholder="Your name" required />
          </div>
          <div className={styles.formGroup}>
            <label htmlFor="email">Email</label>
            <input type="email" id="email" placeholder="you@example.com" required />
          </div>
          <div className={styles.formGroup}>
            <label htmlFor="message">Message</label>
            <textarea id="message" rows="5" placeholder="Type your message..." required />
          </div>
          <button type="submit">Send Message</button>
        </form>

        <div className={styles.contactInfo}>
          <h3>Our Office</h3>
          <p>Skill Techno, 2nd Floor, Arcot Road, Chennai - 600024</p>
          <p>Email: support@skilltechno.in</p>
          <p>Phone: +91 98765 43210</p>
          <div className={styles.mapWrapper}>
            <iframe
              title="Skill Techno Location"
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3105.088063460593!2d80.2177972!3d13.0604166!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3a5267189304dcef%3A0x8b1fd82b3bfb964d!2sArcot%20Rd%2C%20Chennai%2C%20Tamil%20Nadu!5e0!3m2!1sen!2sin!4v1710000000000"
              width="100%"
              height="250"
              style={{ border: '0', borderRadius: '12px' }}
            
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            ></iframe>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ContactUs;
