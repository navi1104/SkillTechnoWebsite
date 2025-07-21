import React from 'react';
import styles from './Home.module.scss';


import { Link } from 'react-router-dom';
import Slider from 'react-slick';
import 'slick-carousel/slick/slick.css';
import 'slick-carousel/slick/slick-theme.css';

import { useRef, useEffect,useState


 } from 'react';

 

const Home = () => {

  // Inside Home.tsx (simplified extract for scroll reveal logic)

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


const CustomPrevArrow = (props: any) => {
  const { className, style, onClick } = props;
  return (
    <div
      className={className}
      style={{ ...style, display: "block", left: "-30px", zIndex: 2 }}
      onClick={onClick}
    />
  );
};

const CustomNextArrow = (props: any) => {
  const { className, style, onClick } = props;
  return (
    <div
      className={className}
      style={{ ...style, display: "block", right: "-30px", zIndex: 2 }}
      onClick={onClick}
    />
  );
};

const [visibleSections, setVisibleSections] = useState<string[]>([]);

useEffect(() => {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        const sectionName = entry.target.getAttribute("data-section");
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

// const [currentIndex, setCurrentIndex] = useState(0);
const testimonialRef = useRef(null);
// const [isVisible, setIsVisible] = useState(false);

// useEffect(() => {
//   const interval = setInterval(() => {
//     setCurrentIndex((prevIndex) => (prevIndex + 1) % testimonials.length);
//   }, 2000);
//   return () => clearInterval(interval);
// }, []);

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


// useEffect(() => {
//   const observer = new IntersectionObserver(
//     (entries) => {
//       entries.forEach((entry) => {
//         if (entry.isIntersecting) {
//           setIsVisible(true);
//         }
//       });
//     },
//     { threshold: 0.2 }
//   );

//   if (testimonialRef.current) {
//     observer.observe(testimonialRef.current);
//   }

//   return () => {
//     if (testimonialRef.current) {
//       observer.unobserve(testimonialRef.current);
//     }
//   };
// }, []);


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
     <section
  className={`${styles.services} ${visibleSections.includes('services') ? styles.visible : ''}`}
  data-section="services"
  ref={servicesRef}
>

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
<section
  className={`${styles.statsSection} ${visibleSections.includes('stats') ? styles.visible : ''}`}
  data-section="stats"
  ref={sectionRefs.stats}
>

  <h2 className={styles.statsHeading}>Our Impact in Numbers</h2>
  <div className={styles.statsWrapper}>
    <div className={styles.statBox}>
      <h3><span id="staffed">0</span>+</h3>
      <p>Professionals Placed in Companies</p>
    </div>
    <div className={styles.statBox}>
      <h3><span id="candidates">0</span>+</h3>
      <p>People Landed Their Dream Jobs</p>
    </div>
    <div className={styles.statBox}>
      <h3><span id="students">0</span>+</h3>
      <p>Students Transformed Their Skills</p>
    </div>
  </div>
</section>



      {/* Testimonials */}
{/* Testimonials */}
{/* <section className={styles.testimonials} ref={testimonialRef}>
  <h2>What People Say</h2>
  <Slider
    dots={true}
    infinite={true}
    speed={500}
    slidesToShow={1}
    slidesToScroll={1}
    autoplay={true}
    autoplaySpeed={1500}
    arrows={true}
  >
    {testimonials.map((item, idx) => (
      <div key={idx} className={styles.testimonialCard}>
        <p>"{item.quote}"</p>
        <span>{item.author}</span>
      </div>
    ))}
  </Slider>

</section> */}

<section
  className={`${styles.testimonials} ${visibleSections.includes('testimonials') ? styles.visible : ''}`}
  data-section="testimonials"
  ref={sectionRefs.testimonials}
>
 <h2>What People Say</h2> <Slider dots={true} infinite={true} speed={500} slidesToShow={1} slidesToScroll={1} autoplay={true} autoplaySpeed={1500} arrows={true} > {testimonials.map((item, idx) => ( <div key={idx} className={styles.testimonialCard}> <p>"{item.quote}"</p> <span>{item.author}</span> </div> ))} </Slider> <a href="https://www.google.com/search?sca_esv=e2ca6d1e93f2384c&sxsrf=AE3TifPCm8MB7j0qXS1XtB0C1OkVvmEIHg:1752380860362&si=AMgyJEtREmoPL4P1I5IDCfuA8gybfVI2d5Uj7QMwYCZHKDZ-E03DeDtnCRqobvBRu-YB4nEarVxBISSUT6hfhkO8U3LLxJ8IuICAmCGe3Xa9MPvYCJ3V_UfBQmcqhWKY-8CYZ3RfMC3b&q=SKILL+TECHNO+Reviews&sa=X&ved=2ahUKEwjHrMW1_7iOAxXNamwGHf3sL1gQ0bkNegQIIxAE&biw=1536&bih=735&dpr=1.25" target="_blank" rel="noopener noreferrer" className={styles.viewMoreBtn} > View More Reviews on Google </a> </section>


      {/* Call to Action */}
     <section
  className={`${styles.ctaSection} ${visibleSections.includes('cta') ? styles.visible : ''}`}
  data-section="cta"
  ref={sectionRefs.cta}
>

        <h2>Ready to Level Up?</h2>
        <p>Join 10,000+ learners and companies who trust Skill Techno to build their future.</p>
        <Link to="/contact-us" className={styles.ctaBtn}>Contact Us</Link>
      </section>
    </div>
  );
};

export default Home;



