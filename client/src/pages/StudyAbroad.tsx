import React, { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import styles from './StudyAbroad.module.scss';
import { 
  FaGraduationCap, 
  FaGlobeAmericas, 
  FaPassport, 
  FaFileAlt, 
  FaUniversity, 
  FaHandshake,
  FaCheckCircle,
  FaPlane
} from 'react-icons/fa';

const StudyAbroad = () => {
  const [visibleSections, setVisibleSections] = useState<string[]>([]);
  const [activeCountry, setActiveCountry] = useState(0);
  
  const heroRef = useRef<HTMLDivElement>(null);
  const servicesRef = useRef<HTMLDivElement>(null);
  const processRef = useRef<HTMLDivElement>(null);
  const countriesRef = useRef<HTMLDivElement>(null);
  const whyUsRef = useRef<HTMLDivElement>(null);

  const sectionRefs = {
    hero: heroRef,
    services: servicesRef,
    process: processRef,
    countries: countriesRef,
    whyUs: whyUsRef,
  };

  // Intersection Observer for animations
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

    Object.values(sectionRefs).forEach((ref) => {
      if (ref.current) observer.observe(ref.current);
    });

    return () => {
      Object.values(sectionRefs).forEach((ref) => {
        if (ref.current) observer.unobserve(ref.current);
      });
    };
  }, [visibleSections]);

  // Auto-rotate countries
  useEffect(() => {
    const interval = setInterval(() => {
      setActiveCountry((prev) => (prev + 1) % countries.length);
    }, 4000);
    return () => clearInterval(interval);
  }, []);

  const services = [
    {
      icon: <FaUniversity />,
      title: 'University Selection',
      description: 'Expert guidance to choose the perfect university matching your goals and budget',
    },
    {
      icon: <FaFileAlt />,
      title: 'Application Support',
      description: 'Complete assistance with applications, essays, and documentation',
    },
    {
      icon: <FaPassport />,
      title: 'Visa Assistance',
      description: 'End-to-end visa processing and interview preparation support',
    },
    {
      icon: <FaGraduationCap />,
      title: 'Test Preparation',
      description: 'IELTS, TOEFL, GRE, GMAT coaching by certified instructors',
    },
    {
      icon: <FaHandshake />,
      title: 'Scholarship Guidance',
      description: 'Identify and apply for scholarships to fund your education',
    },
    {
      icon: <FaPlane />,
      title: 'Pre-Departure Support',
      description: 'Accommodation, travel, and settling-in assistance',
    },
  ];

  const countries = [
    {
      name: 'USA',
      image: 'https://images.unsplash.com/photo-1485738422979-f5c462d49f74?w=800&h=600&fit=crop',
      universities: '4,000+',
      description: 'Home to world\'s top universities with cutting-edge research',
    },
    {
      name: 'UK',
      image: 'https://images.unsplash.com/photo-1513635269975-59663e0ac1ad?w=800&h=600&fit=crop',
      universities: '150+',
      description: 'Rich heritage, shorter courses, and globally recognized degrees',
    },
    {
      name: 'Canada',
      image: 'https://images.unsplash.com/photo-1517935706615-2717063c2225?w=800&h=600&fit=crop',
      universities: '100+',
      description: 'Affordable education with excellent post-study work opportunities',
    },
    {
      name: 'Australia',
      image: 'https://images.unsplash.com/photo-1523482580672-f109ba8cb9be?w=800&h=600&fit=crop',
      universities: '43+',
      description: 'High quality of life and welcoming international student community',
    },
  ];

  const process = [
    {
      step: '01',
      title: 'Free Consultation',
      description: 'Discuss your goals, budget, and preferences with our expert counselors',
    },
    {
      step: '02',
      title: 'University Shortlisting',
      description: 'Get personalized university recommendations based on your profile',
    },
    {
      step: '03',
      title: 'Application Process',
      description: 'We handle all applications, essays, and documentation for you',
    },
    {
      step: '04',
      title: 'Visa & Travel',
      description: 'Complete visa support and pre-departure guidance',
    },
  ];

  const stats = [
    { number: '500+', label: 'Students Placed' },
    { number: '25+', label: 'Countries' },
    { number: '100+', label: 'Partner Universities' },
    { number: '95%', label: 'Visa Success Rate' },
  ];

  return (
    <div className={styles.studyAbroad}>
      {/* Hero Section */}
      <section className={styles.hero} ref={heroRef} data-section="hero">
        <div className={styles.heroBackground}>
          <div className={styles.heroOverlay}></div>
          
          {/* Floating Images */}
          <div className={styles.floatingImages}>
            <div className={styles.floatingImg1}>
              <img src="https://images.unsplash.com/photo-1523240795612-9a054b0db644?w=300&h=300&fit=crop" alt="Student 1" />
            </div>
            <div className={styles.floatingImg2}>
              <img src="https://images.unsplash.com/photo-1571260899304-425eee4c7efc?w=300&h=300&fit=crop" alt="Student 2" />
            </div>
            <div className={styles.floatingImg3}>
              <img src="https://images.unsplash.com/photo-1491975474562-1f4e30bc9468?w=300&h=300&fit=crop" alt="Student 3" />
            </div>
          </div>
        </div>
        
        <div className={styles.heroContent}>
          <div className={styles.heroLabel}>
            <FaGlobeAmericas />
            <span>Your Journey Starts Here</span>
          </div>
          <h1>
            Turn Your <span className={styles.highlight}>Study Abroad</span> Dreams Into Reality
          </h1>
          <p>
            Expert guidance for studying in the world's top universities. 
            From university selection to visa support, we're with you every step of the way.
          </p>
          
          <div className={styles.heroCta}>
            <Link to="/contact-us" className={styles.primaryBtn}>
              <span>Book Free Consultation</span>
              <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
                <path d="M4 10H16M16 10L11 5M16 10L11 15" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </Link>
            {/* <button className={styles.secondaryBtn}>
              <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
                <path d="M10 0C4.477 0 0 4.477 0 10s4.477 10 10 10 10-4.477 10-10S15.523 0 10 0zm-1 14.5v-9l6 4.5-6 4.5z" fill="currentColor"/>
              </svg>
              Watch Success Stories
            </button> */}
          </div>

          <div className={styles.heroStats}>
            {stats.map((stat, idx) => (
              <div key={idx} className={styles.statBox}>
                <div className={styles.statNumber}>{stat.number}</div>
                <div className={styles.statLabel}>{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section 
        className={`${styles.services} ${visibleSections.includes('services') ? styles.visible : ''}`}
        ref={servicesRef}
        data-section="services"
      >
        <div className={styles.container}>
          <div className={styles.sectionHeader}>
            <span className={styles.sectionLabel}>Our Services</span>
            <h2>Complete End-to-End Support</h2>
            <p>Everything you need to study abroad—all in one place</p>
          </div>

          <div className={styles.servicesGrid}>
            {services.map((service, idx) => (
              <div key={idx} className={styles.serviceCard}>
                <div className={styles.serviceIcon}>{service.icon}</div>
                <h3>{service.title}</h3>
                <p>{service.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Popular Destinations */}
      <section 
        className={`${styles.countries} ${visibleSections.includes('countries') ? styles.visible : ''}`}
        ref={countriesRef}
        data-section="countries"
      >
        <div className={styles.container}>
          <div className={styles.sectionHeader}>
            <span className={styles.sectionLabel}>Popular Destinations</span>
            <h2>Study in World's Best Countries</h2>
          </div>

          <div className={styles.countriesSlider}>
            {countries.map((country, idx) => (
              <div
                key={idx}
                className={`${styles.countryCard} ${activeCountry === idx ? styles.active : ''}`}
                style={{ backgroundImage: `url(${country.image})` }}
              >
                <div className={styles.countryOverlay}></div>
                <div className={styles.countryContent}>
                  <h3>{country.name}</h3>
                  <div className={styles.countryMeta}>{country.universities} Universities</div>
                  <p>{country.description}</p>
                </div>
              </div>
            ))}
          </div>

          <div className={styles.countryDots}>
            {countries.map((_, idx) => (
              <button
                key={idx}
                className={`${styles.dot} ${activeCountry === idx ? styles.active : ''}`}
                onClick={() => setActiveCountry(idx)}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Process Section */}
      <section 
        className={`${styles.process} ${visibleSections.includes('process') ? styles.visible : ''}`}
        ref={processRef}
        data-section="process"
      >
        <div className={styles.container}>
          <div className={styles.sectionHeader}>
            <span className={styles.sectionLabel}>How It Works</span>
            <h2>Your Path to Success in 4 Simple Steps</h2>
          </div>

          <div className={styles.processTimeline}>
            {process.map((item, idx) => (
              <div key={idx} className={styles.processStep}>
                <div className={styles.stepNumber}>{item.step}</div>
                <div className={styles.stepContent}>
                  <h3>{item.title}</h3>
                  <p>{item.description}</p>
                </div>
                {idx < process.length - 1 && <div className={styles.stepConnector}></div>}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section 
        className={`${styles.whyUs} ${visibleSections.includes('whyUs') ? styles.visible : ''}`}
        ref={whyUsRef}
        data-section="whyUs"
      >
        <div className={styles.container}>
          <div className={styles.whyUsContent}>
            <div className={styles.whyUsText}>
              <span className={styles.sectionLabel}>Why Choose Us</span>
              <h2>Experience That Makes the Difference</h2>
              <ul className={styles.benefitsList}>
                <li><FaCheckCircle /> 15+ years of expertise in study abroad counseling</li>
                <li><FaCheckCircle /> Partnerships with 100+ top universities worldwide</li>
                <li><FaCheckCircle /> 95% visa success rate with proven track record</li>
                <li><FaCheckCircle /> Free IELTS/TOEFL preparation classes included</li>
                <li><FaCheckCircle /> Post-landing support and career guidance</li>
                <li><FaCheckCircle /> Transparent process with no hidden costs</li>
              </ul>
              <Link to="/contact-us" className={styles.ctaButton}>
                Start Your Journey Today
              </Link>
            </div>
            <div className={styles.whyUsImage}>
              <img 
                src="https://images.unsplash.com/photo-1523050854058-8df90110c9f1?w=600&h=800&fit=crop" 
                alt="Happy students"
              />
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className={styles.finalCta}>
        <div className={styles.ctaContent}>
          <h2>Ready to Chase Your Dreams?</h2>
          <p>Book your free consultation today and take the first step towards your international education</p>
          <Link to="/contact-us" className={styles.ctaBtn}>
            <span>Get Started Now</span>
            <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
              <path d="M4 10H16M16 10L11 5M16 10L11 15" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </Link>
        </div>
      </section>
    </div>
  );
};

export default StudyAbroad;