import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import styles from './Navbar.module.scss';
import logo from '../../assets/images/SkillTechnoMainLogo.png';

const navItems = [
  { text: 'Home', path: '/' },
  { text: 'About Us', path: '/about-us' },
  { text: 'Manpower', path: '/manpower-services' },
  { text: 'Training', path: '/training' },
  { text: 'Careers', path: '/careers' },
  { text: 'Gallery', path: '/gallery' },
  { text: 'Blogs', path: '/blogs' },
  { text: 'Contact', path: '/contact-us' },
  { text: 'FAQ', path: '/faq' },
];

const Navbar = () => {
  const [mobileOpen, setMobileOpen] = useState(false);
  const location = useLocation();

  const toggleDrawer = () => setMobileOpen((prev) => !prev);

  return (
    <header className={styles.navbar}>
      <div className={styles.navInner}>
        <Link to="/" className={styles.logoLink}>
          <img src={logo} alt="Skill Techno Logo" className={styles.logo} />
        </Link>

        <nav className={styles.desktopNav}>
          {navItems.map((item) => (
            <Link
              key={item.text}
              to={item.path}
              className={`${styles.navItem} ${location.pathname === item.path ? styles.active : ''}`}
            >
              {item.text}
            </Link>
          ))}
        </nav>

        <button className={styles.hamburger} onClick={toggleDrawer}>
          <span className={styles.bar}></span>
          <span className={styles.bar}></span>
          <span className={styles.bar}></span>
        </button>
      </div>

      <div className={`${styles.mobileDrawer} ${mobileOpen ? styles.open : ''}`}>
        <button className={styles.closeBtn} onClick={toggleDrawer}>×</button>
        <nav className={styles.mobileNav}>
          {navItems.map((item) => (
            <Link
              key={item.text}
              to={item.path}
              className={`${styles.navItem} ${location.pathname === item.path ? styles.active : ''}`}
              onClick={toggleDrawer}
            >
              {item.text}
            </Link>
          ))}
        </nav>
      </div>
    </header>
  );
};

export default Navbar;
