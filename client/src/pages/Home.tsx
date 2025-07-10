import React from 'react';
import styles from './Home.module.scss';
import { Link } from 'react-router-dom';
import { useRef, useEffect,useState


 } from 'react';

const Home = () => {

  const testimonials = [
  {
    quote: 'Skill Techno helped me crack IELTS in my first attempt. Super professional and friendly trainers!',
    author: '— Aishwarya R, Student',
  },
  {
    quote: 'We hired multiple resources through them. Their turnaround and quality is top-notch.',
    author: '— Vignesh K, HR, TechCorp',
  },
  {
    quote: 'The institute identified my weaknesses and taught me the basics, greatly improving my English skills.',
    author: '— Anonymous, Student',
  },
  {
    quote: 'Skill Techno’s training was instrumental in enhancing my HR skills. Highly recommended!',
    author: '— Anonymous, HR Professional',
  },
];

const [currentIndex, setCurrentIndex] = useState(0);
const testimonialRef = useRef(null);
const [isVisible, setIsVisible] = useState(false);

useEffect(() => {
  const interval = setInterval(() => {
    setCurrentIndex((prevIndex) => (prevIndex + 1) % testimonials.length);
  }, 2000);
  return () => clearInterval(interval);
}, []);

useEffect(() => {
  const animateCount = (id: string, target: number) => {
    const el = document.getElementById(id);
    if (!el) return;
    let start = 0;
    const duration = 2000;
    const stepTime = Math.abs(Math.floor(duration / target));
    const timer = setInterval(() => {
      start += 1;
      el.textContent = start.toString();
      if (start >= target) clearInterval(timer);
    }, stepTime);
  };

  animateCount('staffed', 1500);
  animateCount('candidates', 4000);
  animateCount('students', 12000);
}, []);


useEffect(() => {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      });
    },
    { threshold: 0.2 }
  );

  if (testimonialRef.current) {
    observer.observe(testimonialRef.current);
  }

  return () => {
    if (testimonialRef.current) {
      observer.unobserve(testimonialRef.current);
    }
  };
}, []);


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
  return (
    <div className={styles.home}>
{/* Hero Section */}
<section className={styles.hero}>

  <div className={styles.heroContent}>
    <h1>Empowering Skills, Elevating Careers</h1>
    <p>India’s premium training and staffing partner, trusted by students and companies alike.</p>
    <Link to="/contact-us" className={styles.ctaBtn}>Get in Touch</Link>
  </div>
</section>




 {/* Services Section */}
      <section className={styles.services}>
        <h2>Our Signature Offerings</h2>
        <div className={styles.cards}>
          {[
            {
              to: '/training',
              title: 'Training',
              desc: 'Master Spoken English, IELTS, Hindi, Corporate Communication, and more with our expert-led programs.',
            },
            {
              to: '/manpower-services',
              title: 'Staffing Solutions',
              desc: 'Industry-grade manpower services that connect top talent with premium organizations.',
            },
            {
              to: '/study-abroad',
              title: 'Study Abroad Assistance',
              desc: 'Personalized guidance and support for students aiming to pursue education overseas with confidence.',
            },
          ].map((service, idx) => (
            <Link
              key={service.title}
              to={service.to}
              className={`${styles.card} ${visibleCards.includes(idx) ? styles.visible : ''}`}
              ref={(el) => (cardsRef.current[idx] = el)}
            >
              <h3>{service.title}</h3>
              <p>{service.desc}</p>
            </Link>
          ))}
        </div>
      </section>
{/* Stats Section */}
<section className={styles.statsSection}>
  <h2 className={styles.statsHeading}>Our Impact in Numbers</h2>
  <div className={styles.statsWrapper}>
    <div className={styles.statBox}>
      <h3><span id="staffed">0</span>+</h3>
      <p>Corporate Professionals Placed</p>
    </div>
    <div className={styles.statBox}>
      <h3><span id="candidates">0</span>+</h3>
      <p>Job Seekers Empowered</p>
    </div>
    <div className={styles.statBox}>
      <h3><span id="students">0</span>+</h3>
      <p>Students Upskilled</p>
    </div>
  </div>
</section>


      {/* Testimonials */}
      <section className={styles.testimonials} ref={testimonialRef}>
  <h2>What People Say</h2>
  <div className={`${styles.testimonialList} ${isVisible ? styles.visible : ''}`}>
    <div className={styles.testimonial}>
      <p>"{testimonials[currentIndex].quote}"</p>
      <span>{testimonials[currentIndex].author}</span>
    </div>
  </div>
</section>


      {/* Call to Action */}
      <section className={styles.ctaSection}>
        <h2>Ready to Level Up?</h2>
        <p>Join 10,000+ learners and companies who trust Skill Techno to build their future.</p>
        <Link to="/contact-us" className={styles.ctaBtn}>Contact Us</Link>
      </section>
    </div>
  );
};

export default Home;
