import React from 'react';
import { Box, Typography, Button } from '@mui/material';
import styles from './HeroSection.module.scss';

const HeroSection: React.FC = () => {
  return (
    <Box component="section" className={styles.heroSection}>
      <Box className={styles.overlay} />
      <Box className={styles.content}>
        <Typography variant="h1" className={styles.headline}>
          Empowering Careers,<br /> Elevating Businesses
        </Typography>
        <Typography variant="h6" className={styles.subheadline}>
          Premium Training & Elite Staffing Solutions in Chennai
        </Typography>
        <Button
          variant="contained"
          color="primary"
          className={styles.ctaButton}
          href="/contact-us"
          size="large"
        >
          Get Started Today
        </Button>
      </Box>
    </Box>
  );
};

export default HeroSection;
