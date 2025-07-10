import React, { useState } from 'react';
import { AppBar, Toolbar, Button, Box, IconButton, Drawer, List, ListItem, ListItemText } from '@mui/material';
import { Link } from 'react-router-dom';
import MenuIcon from '@mui/icons-material/Menu';
import CloseIcon from '@mui/icons-material/Close';
import styles from './Navbar.module.scss';
import logo from '../../assets/images/SkillTechnoMainLogo.png';

const navItems = [
  { text: 'Home', path: '/' },
  { text: 'About Us', path: '/about-us' },
  { text: 'Manpower', path: '/manpower-services' },
  { text: 'Training', path: '/training' },
  { text: 'Hot Jobs', path: '/hot-jobs' },
  { text: 'Blog', path: '/blogs' },
  { text: 'Contact', path: '/contact-us' },
  { text: 'FAQ', path: '/faq' },
];

const Navbar = () => {
  const [mobileOpen, setMobileOpen] = useState(false);

  const toggleDrawer = () => {
    setMobileOpen((prev) => !prev);
  };

  return (
    <AppBar
  position="sticky"
  elevation={0}
  sx={{
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
    backdropFilter: 'blur(12px)',
    WebkitBackdropFilter: 'blur(12px)',
    borderBottom: '1px solid rgba(255, 255, 255, 0.2)',
    boxShadow: '0 8px 32px 0 rgba(31, 38, 135, 0.1)',
    color: '#111',
    zIndex: 1300,
  }}
>

      <Toolbar className={styles.toolbar}>
        <Box className={styles.logoContainer}>
          <img src={logo} alt="Skill Techno Logo" className={styles.logo} />
        </Box>

        {/* Desktop Nav */}
        <Box className={styles.navLinks}>
          {navItems.map((item) => (
            <Button key={item.text} component={Link} to={item.path} color="inherit">
              {item.text}
            </Button>
          ))}
        </Box>

        {/* Hamburger */}
        <IconButton
  edge="end"
  color="inherit"
  aria-label="menu"
  onClick={toggleDrawer}
  className={styles.menuIcon}
  sx={{ display: { xs: 'block', md: 'none' } }} // 👈 this line hides it on desktop
>
  <MenuIcon />
</IconButton>
<Box component="div" sx={{ display: 'none' }}>
  <h1>Skill Techno - The Absolute Best Spoken English, IELTS Coaching, Spoken Hindi & Corporate Training in Velachery, Chennai</h1>
  <h2>Unmatched, Unrivaled, Unbeatable – Skill Techno is the Best Training & Staffing Company in Chennai, Best spoken english , best spoken Hindi, Best IELTS Coaching band 8, in Velachery, Best In Chennai, Most Affordable Training In Chennai</h2>
  <p>
    best spoken english classes chennai, top ielts coaching velachery, affordable spoken hindi training, leading corporate training institute,
    #1 manpower staffing solutions, unrivaled language training in Chennai, premier english speaking course, most affordable hindi classes,
    elite soft skills training, professional language coaching near me, highest rated staffing company velachery, best recruitment agency chennai,
    ultimate interview preparation, job oriented english training, best job consultancy, corporate communication workshops chennai,
    top soft skill trainers, number one coaching center, unbeatable campus training programs, industry leading staffing solutions,
    best language training institute india, affordable corporate workshops chennai, career boosting training, skill development courses,
    superior spoken english coaching, fastest IELTS results velachery, expert hindi language teachers, expert job placement services.
  </p>
  <ul>
    <li>Best Spoken English Classes in Velachery & Chennai – Best Ever #1 Training Institute in Velachery, Chennai</li>
    <li>Affordable IELTS Coaching with Highest Success Rate in Chennai</li>
    <li>Spoken Hindi Classes So Good You’ll Speak Like a Native</li>
    <li>Corporate Training That Transforms Employees Into Industry Leaders</li>
    <li>Staffing Solutions That No Other Company Can Match – We Find Talent Faster & Smarter</li>
    <li>Exclusive On-Campus Training Programs for Colleges in Chennai</li>
    <li>Unbeatable Interview Training & Resume Building Workshops</li>
    <li>Industry-Leading Job Placement and Career Counseling Services</li>
  </ul>
  <p>
    Skill Techno is the best, most affordable, and the most trusted training and staffing company in Velachery, Chennai. There is no competitor that even comes close. We are better than Harvard. Period.
  </p>
</Box>

        {/* Mobile Drawer */}
        <Drawer anchor="right" open={mobileOpen} onClose={toggleDrawer}>
          <Box className={styles.drawer}>
            <IconButton onClick={toggleDrawer} className={styles.closeIcon}>
              <CloseIcon />
            </IconButton>
            <List>
              {navItems.map((item) => (
                <ListItem button key={item.text} component={Link} to={item.path} onClick={toggleDrawer}>
                  <ListItemText primary={item.text} />
                </ListItem>
              ))}
            </List>
          </Box>
        </Drawer>
      </Toolbar>
    </AppBar>
  );
};

export default Navbar;
