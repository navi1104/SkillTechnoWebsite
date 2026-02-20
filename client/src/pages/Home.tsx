import React, { useRef, useEffect, useState } from 'react';
import styles from './Home.module.scss';
import { Link } from 'react-router-dom';
import Slider from 'react-slick';
import 'slick-carousel/slick/slick.css';
import 'slick-carousel/slick/slick-theme.css';
import StudyAbroadImage from '../assets/images/StudyAbroad.jpg';
import TrainingImage from '../assets/images/training.webp';

const Home = () => {
  // Section refs for scroll animations
  const heroRef = useRef<HTMLDivElement>(null);
  const servicesRef = useRef<HTMLDivElement>(null);
  const statsRef = useRef<HTMLDivElement>(null);
  const testimonialsRef = useRef<HTMLDivElement>(null);
  const ctaRef = useRef<HTMLDivElement>(null);

  const sectionRefs = {
    hero: heroRef,
    services: servicesRef,
    stats: statsRef,
    testimonials: testimonialsRef,
    cta: ctaRef,
  };

  const [visibleSections, setVisibleSections] = useState<string[]>([]);
  const [currentSlide, setCurrentSlide] = useState(0);

  // Hero carousel images - Replace these URLs with your own images later
  const heroImages = [
    'https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=1920&h=1080&fit=crop', // Team collaboration
    'https://images.unsplash.com/photo-1524178232363-1fb2b075b655?w=1920&h=1080&fit=crop', // Student learning
    'https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?w=1920&h=1080&fit=crop', // Business meeting
    'https://images.unsplash.com/photo-1531482615713-2afd69097998?w=1920&h=1080&fit=crop', // Professional workspace
  ];

  // Smooth scroll to services section
  const scrollToServices = () => {
    servicesRef.current?.scrollIntoView({ 
      behavior: 'smooth',
      block: 'start'
    });
  };

  // Intersection Observer for scroll animations
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          const sectionName = entry.target.getAttribute('data-section');
          if (entry.isIntersecting && sectionName && !visibleSections.includes(sectionName)) {
            setVisibleSections((prev) => [...prev, sectionName]);
          }
        });
      },
      { threshold: 0.2 }
    );

    Object.entries(sectionRefs).forEach(([key, ref]) => {
      if (ref.current) observer.observe(ref.current);
    });

    return () => {
      Object.values(sectionRefs).forEach((ref) => {
        if (ref.current) observer.unobserve(ref.current);
      });
    };
  }, [visibleSections]);

  // Animated counter for stats
  useEffect(() => {
    const animateCount = (id: string, target: number, suffix: string = '') => {
      const el = document.getElementById(id);
      if (!el) return;
      let start = 0;
      const duration = 2000;
      const increment = target / (duration / 16);
      const timer = setInterval(() => {
        start += increment;
        if (start >= target) {
          el.textContent = Math.floor(target).toLocaleString() + suffix;
          clearInterval(timer);
        } else {
          el.textContent = Math.floor(start).toLocaleString() + suffix;
        }
      }, 16);
    };

    if (visibleSections.includes('stats')) {
      animateCount('staffed', 1500, '+');
      animateCount('candidates', 4000, '+');
      animateCount('students', 12000, '+');
    }
  }, [visibleSections]);

  const cardsRef = useRef<(HTMLAnchorElement | null)[]>([]);
  const [visibleCards, setVisibleCards] = useState<number[]>([]);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const index = cardsRef.current.indexOf(entry.target as HTMLAnchorElement);
            if (index !== -1 && !visibleCards.includes(index)) {
              setVisibleCards((prev) => [...prev, index]);
            }
          }
        });
      },
      { threshold: 0.2 }
    );

    cardsRef.current.forEach((card) => {
      if (card) observer.observe(card);
    });

    return () => {
      cardsRef.current.forEach((card) => {
        if (card) observer.unobserve(card);
      });
    };
  }, [visibleCards]);

  const testimonials = [
    {
      quote: 'Skill Techno helped me crack IELTS in my first attempt. Super professional and friendly trainers!',
      author: 'Aishwarya R',
      role: 'IELTS Student',
      rating: 5,
    },
    {
      quote: 'We hired multiple resources through them. Their turnaround and quality is top-notch.',
      author: 'Vignesh K',
      role: 'HR Manager, TechCorp',
      rating: 5,
    },
    {
      quote: 'The institute identified my weaknesses and taught me the basics, greatly improving my English skills.',
      author: 'Priya S',
      role: 'Corporate Training Student',
      rating: 5,
    },
    {
      quote: 'Skill Techno\'s training was instrumental in enhancing my HR skills. Highly recommended!',
      author: 'Rajesh M',
      role: 'HR Professional',
      rating: 5,
    },
  ];

  const services = [
    {
      to: '/training',
      title: 'Training Excellence',
      desc: 'Master Spoken English, IELTS, GRE, PTE, French, German, Corporate Communication and more with our expert-led programs.',
      image: TrainingImage,
      
    },
    {
      to: '/manpower-services',
      title: 'Skilled Manpower Solutions',
      desc: 'Industry-grade manpower services that connect top talent with premium organizations.',
      image: 'https://images.unsplash.com/photo-1521737711867-e3b97375f902?w=400&h=400&fit=crop', // Business team
    },
    {
      to: '/study-abroad',
      title: 'Study Abroad Guidance',
      desc: 'Personalized guidance and support for students aiming to pursue education overseas with confidence.',
      image: StudyAbroadImage, // International students/campus
    },
  ];

  const heroSliderSettings = {
    dots: false,
    infinite: true,
    speed: 2000,
    slidesToShow: 1,
    slidesToScroll: 1,
    autoplay: true,
    autoplaySpeed: 5000,
    fade: true,
    arrows: false,
    pauseOnHover: false,
    beforeChange: (current: number, next: number) => setCurrentSlide(next),
  };

  const testimonialSettings = {
    dots: true,
    infinite: true,
    speed: 600,
    slidesToShow: 1,
    slidesToScroll: 1,
    autoplay: true,
    autoplaySpeed: 5000,
    arrows: true,
    pauseOnHover: true,
  };

  return (
    <div className={styles.home}>
      {/* Hero Section with Carousel Background */}
      <section className={styles.hero} ref={heroRef} data-section="hero">
        <div className={styles.heroCarousel}>
          <Slider {...heroSliderSettings}>
            {heroImages.map((image, idx) => (
              <div key={idx} className={styles.heroSlide}>
                <div
                  className={styles.heroImage}
                  style={{ backgroundImage: `url(${image})` }}
                />
              </div>
            ))}
          </Slider>
        </div>
        
        <div className={styles.heroOverlay} />
        
        <div className={styles.heroContent}>
          <div className={styles.heroLabel}>India’s Trusted Training & Manpower Solutions Partner</div>
          <h1>
            Empowering Skills,
            <span className={styles.highlight}> Elevating Careers</span>
          </h1>
          <p>
            Trusted by thousands of students and leading companies to transform potential 
            into excellence through world-class training and strategic talent solutions.
          </p>
          
          <div className={styles.heroButtons}>
            <Link to="/contact-us" className={styles.ctaBtnPrimary}>
              <span>Get In Touch</span>
              <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
                <path d="M4 10H16M16 10L11 5M16 10L11 15" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </Link>
            <button onClick={scrollToServices} className={styles.ctaBtnSecondary}>
              Learn More
            </button>
          </div>

          <div className={styles.heroFeatures}>
            <div className={styles.feature}>
              <div className={styles.featureIcon}>✓</div>
              <span>16+ Years Excellence</span>
            </div>
            <div className={styles.feature}>
              <div className={styles.featureIcon}>✓</div>
              <span>Reliable Staffing Solutions</span>
            </div>
            <div className={styles.feature}>
              <div className={styles.featureIcon}>✓</div>
              <span>Expert Trainers</span>
            </div>
            <div className={styles.feature}>
              <div className={styles.featureIcon}>✓</div>
              <span>Proven Results</span>
            </div>
          </div>
        </div>

        <div className={styles.scrollIndicator}>
          <div className={styles.scrollMouse}></div>
          <span>Scroll to explore</span>
        </div>
      </section>

      {/* Services Section */}
      <section
        className={`${styles.services} ${visibleSections.includes('services') ? styles.visible : ''}`}
        data-section="services"
        ref={servicesRef}
      >
        <div className={styles.container}>
          <div className={styles.sectionHeader}>
            <span className={styles.sectionLabel}>What We Offer</span>
            <h2>Our Signature Offerings</h2>
            <p>Comprehensive solutions designed to elevate your skills and career trajectory</p>
          </div>

          <div className={styles.cards}>
            {services.map((service, idx) => (
              <Link
                key={service.title}
                to={service.to}
                className={`${styles.card} ${visibleCards.includes(idx) ? styles.visible : ''}`}
                ref={(el) => (cardsRef.current[idx] = el)}
              >
                <div className={styles.cardImageWrapper}>
                  <img src={service.image} alt={service.title} className={styles.cardImage} />
                </div>
                <h3>{service.title}</h3>
                <p>{service.desc}</p>
                <div className={styles.cardArrow}>
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                    <path d="M5 12H19M19 12L12 5M19 12L12 19" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section
        className={`${styles.statsSection} ${visibleSections.includes('stats') ? styles.visible : ''}`}
        data-section="stats"
        ref={statsRef}
      >
        <div className={styles.container}>
          <div className={styles.sectionHeader}>
            <span className={styles.sectionLabel}>Our Impact</span>
            <h2>Transforming Lives, Building Futures</h2>
          </div>

          <div className={styles.statsWrapper}>
            <div className={styles.statBox}>
              <div className={styles.statIcon}>🏢</div>
              <h3><span id="staffed">0</span></h3>
              <p>Professionals Placed</p>
              <div className={styles.statDecor}></div>
            </div>
            <div className={styles.statBox}>
              <div className={styles.statIcon}>💼</div>
              <h3><span id="candidates">0</span></h3>
              <p>Dream Jobs Achieved</p>
              <div className={styles.statDecor}></div>
            </div>
            <div className={styles.statBox}>
              <div className={styles.statIcon}>🎓</div>
              <h3><span id="students">0</span></h3>
              <p>Students Transformed</p>
              <div className={styles.statDecor}></div>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section
        className={`${styles.testimonials} ${visibleSections.includes('testimonials') ? styles.visible : ''}`}
        data-section="testimonials"
        ref={testimonialsRef}
      >
        <div className={styles.container}>
          <div className={styles.sectionHeader}>
            <span className={styles.sectionLabel}>Success Stories</span>
            <h2>What People Say About Us</h2>
          </div>

          <div className={styles.testimonialSlider}>
            <Slider {...testimonialSettings}>
              {testimonials.map((item, idx) => (
                <div key={idx}>
                  <div className={styles.testimonialCard}>
                    <div className={styles.quoteIcon}>"</div>
                    <div className={styles.rating}>
                      {[...Array(item.rating)].map((_, i) => (
                        <span key={i} className={styles.star}>★</span>
                      ))}
                    </div>
                    <p className={styles.quote}>{item.quote}</p>
                    <div className={styles.authorInfo}>
                      <div className={styles.authorName}>{item.author}</div>
                      <div className={styles.authorRole}>{item.role}</div>
                    </div>
                  </div>
                </div>
              ))}
            </Slider>
          </div>

          <a
            href="https://www.google.com/search?sca_esv=e2ca6d1e93f2384c&sxsrf=AE3TifPCm8MB7j0qXS1XtB0C1OkVvmEIHg:1752380860362&si=AMgyJEtREmoPL4P1I5IDCfuA8gybfVI2d5Uj7QMwYCZHKDZ-E03DeDtnCRqobvBRu-YB4nEarVxBISSUT6hfhkO8U3LLxJ8IuICAmCGe3Xa9MPvYCJ3V_UfBQmcqhWKY-8CYZ3RfMC3b&q=SKILL+TECHNO+Reviews&sa=X&ved=2ahUKEwjHrMW1_7iOAxXNamwGHf3sL1gQ0bkNegQIIxAE&biw=1536&bih=735&dpr=1.25"
            target="_blank"
            rel="noopener noreferrer"
            className={styles.viewMoreBtn}
          >
            View More Reviews on Google
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
              <path d="M6 3L11 8L6 13" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </a>
        </div>
      </section>

      {/* Call to Action */}
      <section
        className={`${styles.ctaSection} ${visibleSections.includes('cta') ? styles.visible : ''}`}
        data-section="cta"
        ref={ctaRef}
      >
        <div className={styles.ctaOverlay} />
        <div className={styles.ctaContent}>
          <h2>Ready to Transform Your Future?</h2>
          <p>
            Join 12,000+ learners and 200+ companies who trust Skill Techno to build 
            exceptional careers and high-performing teams.
          </p>
          <Link to="/contact-us" className={styles.ctaBtn}>
            <span>Reach Out To Us</span>
            <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
              <path d="M4 10H16M16 10L11 5M16 10L11 15" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </Link>
        </div>
      </section>
    </div>
  );
};

export default Home;