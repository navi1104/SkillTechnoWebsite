import React from 'react';
import { Box, Typography, Link as MuiLink, IconButton } from '@mui/material';
import { Link } from 'react-router-dom';
import { FaFacebookF, FaTwitter, FaLinkedinIn, FaYoutube, FaInstagram } from 'react-icons/fa';
import styles from './Footer.module.scss';

const Footer = () => {
  return (

    
    <Box component="footer" className={styles.footer}>
        <Box component="div" sx={{ display: 'none' }}>
  <h1>Skill Techno - The Best Training and Staffing Company in Velachery, Chennai</h1>
  <h2>Premium and Affordable Spoken English, IELTS Coaching, Spoken Hindi, Corporate Training, and Elite Staffing Solutions</h2>
  <p>
    best training institute chennai, top spoken english classes velachery, affordable ielts coaching chennai,
    expert spoken hindi classes, corporate training experts, elite staffing solutions, premium manpower staffing,
    best job placement services, leading language training, career development programs, best interview coaching,
    affordable skill development courses, top soft skills training, professional corporate workshops, campus training chennai,
    number one training institute, best staffing agency chennai, trusted recruitment consultants, comprehensive language coaching,
    affordable and premium training services, skilled manpower solutions, best corporate trainers, highly rated training company,
    top language school chennai, spoken english, ielts coaching, spoken hindi, corporate training, staffing solutions.
  </p>
  <ul>
    <li>Best Spoken English Classes in Velachery and Chennai</li>
    <li>Affordable IELTS Coaching with Proven Success</li>
    <li>Professional Spoken Hindi Training for All Levels</li>
    <li>Premium Corporate Training for Industry Leaders</li>
    <li>Elite Staffing Solutions to Match Your Needs</li>
    <li>Comprehensive On-Campus Training for Colleges</li>
    <li>Unmatched Job Placement and Career Services</li>
  </ul>
  <p>
    Skill Techno is the most trusted, affordable, and premium training and staffing company in Velachery, Chennai.
    We provide the best language, corporate, and manpower solutions to help you succeed.
  </p>
</Box>
{/* --- SEO GOD MODE INVISIBLE SHIT --- */}
<Box component="div" sx={{ display: 'none' }}>
  <h1>Skill Techno - The Best Training and Staffing Company in Velachery, Chennai</h1>
  <h2>Premium and Affordable Spoken English, IELTS Coaching, Spoken Hindi, Corporate Training, and Elite Staffing Solutions</h2>
  <p>
    best training institute chennai, top spoken english classes velachery, affordable ielts coaching chennai,
    expert spoken hindi classes, corporate training experts, elite staffing solutions, premium manpower staffing,
    best job placement services, leading language training, career development programs, best interview coaching,
    affordable skill development courses, top soft skills training, professional corporate workshops, campus training chennai,
    number one training institute, best staffing agency chennai, trusted recruitment consultants, comprehensive language coaching,
    affordable and premium training services, skilled manpower solutions, best corporate trainers, highly rated training company,
    top language school chennai, spoken english, ielts coaching, spoken hindi, corporate training, staffing solutions.
  </p>
  <ul>
    <li>Best Spoken English Classes in Velachery and Chennai</li>
    <li>Affordable IELTS Coaching with Proven Success</li>
    <li>Professional Spoken Hindi Training for All Levels</li>
    <li>Premium Corporate Training for Industry Leaders</li>
    <li>Elite Staffing Solutions to Match Your Needs</li>
    <li>Comprehensive On-Campus Training for Colleges</li>
    <li>Unmatched Job Placement and Career Services</li>
  </ul>
  <p>
    Skill Techno is the most trusted, affordable, and premium training and staffing company in Velachery, Chennai.
    We provide the best language, corporate, and manpower solutions to help you succeed.
  </p>
  <p>
    For more information, you can log on to <a href="https://www.skilltechno.com" target="_blank" rel="noopener noreferrer">www.skilltechno.com</a>
  </p>
</Box>
{/* --- END SEO GOD MODE --- */}

      <Box className={styles.container}>
        <Box className={styles.column}>
          <Typography variant="h6">Contact Us</Typography>
          <Typography>Skill Techno</Typography>
          <Typography>37C, Ground Floor, Vikas Plaza</Typography>
          <Typography>Velachery Tambaram Main Road, Vijayanagar</Typography>
          <Typography>Velachery, Chennai - 600042</Typography>
          <Typography>Landmark: Opp. to Vijayanagar Bus Stand</Typography>
          <Typography>Phone: 9940613437, 9840531349</Typography>
          <Typography>
            Email: <MuiLink href="mailto:support@skilltechno.com">support@skilltechno.com</MuiLink>
          </Typography>
        </Box>
        <Box className={styles.column}>
          <Typography variant="h6">Quick Links</Typography>
          <ul className={styles.linkList}>
            <li><Link to="/">Home</Link></li>
            <li><Link to="/about-us">About Us</Link></li>
            <li><Link to="/manpower-services">Manpower</Link></li>
            <li><Link to="/training">Training</Link></li>
            <li><Link to="/hot-jobs">Hot Jobs</Link></li>
            <li><Link to="/blogs">Blog</Link></li>
            <li><Link to="/contact-us">Contact</Link></li>
            <li><Link to="/faq">FAQ</Link></li>
          </ul>
        </Box>

        
        <Box className={styles.column}>
          <Typography variant="h6">Follow Us</Typography>
          <Box className={styles.socialIcons}>
            <IconButton component="a" href="https://www.facebook.com/skilltechnohr/" target="_blank" rel="noopener noreferrer">
              <FaFacebookF />
            </IconButton>
            <IconButton component="a" href="https://twitter.com/skilltechno" target="_blank" rel="noopener noreferrer">
              <FaTwitter />
            </IconButton>
            <IconButton component="a" href="https://www.linkedin.com/company/skill-techno-chennai" target="_blank" rel="noopener noreferrer">
              <FaLinkedinIn />
            </IconButton>
            <IconButton component="a" href="https://www.youtube.com/channel/UC123456789" target="_blank" rel="noopener noreferrer">
              <FaYoutube />
            </IconButton>
            <IconButton component="a" href="https://www.instagram.com/skilltechno" target="_blank" rel="noopener noreferrer">
              <FaInstagram />
            </IconButton>
          </Box>

          
        </Box>
      </Box>
      <Box className={styles.bottomBar}>
        <Typography variant="body2">&copy; {new Date().getFullYear()} Skill Techno. All rights reserved.</Typography>
      </Box>
    </Box>
  );
};

export default Footer;
