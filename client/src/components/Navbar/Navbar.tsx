import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import styles from './Navbar.module.scss';
import logo from '../../assets/images/SkillTechnoMainLogo.png';

const navItems = [
  { text: 'Home', path: '/' },
  { text: 'About Us', path: '/about-us' },
  { text: 'Manpower', path: '/manpower-services' },
  { text: 'Training', path: '/training' },
  { text: 'Find a job', path: '/careers' },
  { text: 'Gallery', path: '/gallery' },
  { text: 'Blogs', path: '/blogs' },
  { text: 'Contact', path: '/contact-us' },
  { text: 'FAQ', path: '/faq' },
];

const Navbar = () => {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  const toggleDrawer = () => setMobileOpen((prev) => !prev);

  // Close mobile menu when route changes
  useEffect(() => {
    setMobileOpen(false);
  }, [location]);

  // Handle scroll effect
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Prevent body scroll when mobile menu is open
  useEffect(() => {
    if (mobileOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [mobileOpen]);

  return (
    <>
      <header className={`${styles.navbar} ${scrolled ? styles.scrolled : ''}`}>
        <div className={styles.navInner}>
          <Link to="/" className={styles.logoLink}>
            <img src={logo} alt="Skill Techno" className={styles.logo} />
          </Link>

          <nav className={styles.desktopNav}>
            {navItems.map((item) => (
              <Link
                key={item.text}
                to={item.path}
                className={`${styles.navItem} ${location.pathname === item.path ? styles.active : ''}`}
              >
                {item.text}
                <span className={styles.navItemUnderline}></span>
              </Link>
            ))}
          </nav>

          <button 
            className={`${styles.hamburger} ${mobileOpen ? styles.open : ''}`} 
            onClick={toggleDrawer}
            aria-label="Toggle navigation menu"
          >
            <span className={styles.bar}></span>
            <span className={styles.bar}></span>
            <span className={styles.bar}></span>
          </button>
        </div>
      </header>

      {/* Mobile Menu Overlay */}
      <div 
        className={`${styles.mobileOverlay} ${mobileOpen ? styles.open : ''}`}
        onClick={toggleDrawer}
      />

      {/* Mobile Drawer */}
      <div className={`${styles.mobileDrawer} ${mobileOpen ? styles.open : ''}`}>
        <div className={styles.drawerHeader}>
          <div className={styles.drawerLogo}>
            <img src={logo} alt="Skill Techno" />
            <span>Skill Techno</span>
          </div>
          <button 
            className={styles.closeBtn} 
            onClick={toggleDrawer}
            aria-label="Close navigation menu"
          >
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
              <path d="M18 6L6 18M6 6L18 18" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
            </svg>
          </button>
        </div>

        <nav className={styles.mobileNav}>
          {navItems.map((item, index) => (
            <Link
              key={item.text}
              to={item.path}
              className={`${styles.mobileNavItem} ${location.pathname === item.path ? styles.active : ''}`}
              onClick={toggleDrawer}
              style={{ animationDelay: `${index * 0.05}s` }}
            >
              <span className={styles.navIcon}></span>
              {item.text}
              {location.pathname === item.path && (
                <svg className={styles.activeIcon} width="20" height="20" viewBox="0 0 20 20" fill="none">
                  <path d="M16.666 5L7.49935 14.1667L3.33268 10" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              )}
            </Link>
          ))}
        </nav>

        <div className={styles.drawerFooter}>
          <Link to="/contact-us" className={styles.ctaButton} onClick={toggleDrawer}>
            Get in Touch
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
              <path d="M3 8H13M13 8L9 4M13 8L9 12" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </Link>
        </div>
      </div>
    </>
  );
};

export default Navbar;