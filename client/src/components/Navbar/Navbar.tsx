import React, { useState } from 'react';
import { AppBar, Toolbar, Button, Box, IconButton, Drawer, List, ListItem, ListItemText } from '@mui/material';
import { Link } from 'react-router-dom';
import MenuIcon from '@mui/icons-material/Menu';
import CloseIcon from '@mui/icons-material/Close';
import styles from './Navbar.module.scss';
import logo from '../../assets/images/logoMain.png';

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
    <AppBar position="static" color="default" className={styles.navbar}>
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
