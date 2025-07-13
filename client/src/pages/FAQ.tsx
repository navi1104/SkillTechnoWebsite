import React, { useState } from 'react';
import styles from './FAQ.module.scss';
import { Plus, Minus } from 'lucide-react';

const faqs = [
  { q: "Should I send a resume to get a job ?", a: "Yes, please send your resume to support@skilltechno.com." },
  { q: "Do you conduct direct physical classes?", a: "Yes, we conduct in-person classes at our Chennai office." },
  { q: "Do you have online IELTS coaching ?", a: "Yes, online IELTS coaching is available." },
  { q: "Is your recruitment service chargeable ?", a: "Yes. Employers please contact us for commercial details." },
  { q: "What are the other classes conducted online ?", a: "We offer Soft Skills, Spoken English, and more online." },
  { q: "Is the placement service free ?", a: "Yes, it's free for job seekers." },
  { q: "Is the training time flexible?", a: "Yes. Timing is flexible for both in-house and online." },
  { q: "Where do I send my resume ?", a: "Send it to support@skilltechno.com." },
  { q: "Can I walk in directly to your office ?", a: "Yes. Walk-ins are allowed during working hours." },
  { q: "Should I book an appointment for immigration consultation ?", a: "Yes. We recommend prior booking." },
  { q: "What visa types do you assist for Canada ?", a: "Student, PR, Work, Visitor, etc." },
  { q: "What is the immigration procedure to Canada/UK/USA ?", a: "Please contact our experts for step-by-step guidance." },
  { q: "Can I get admission without IELTS in some countries?", a: "Yes, some institutions allow it. Contact us for options." },
];

const FAQ = () => {
  const [active, setActive] = useState<number | null>(null);

  const toggle = (i: number) => {
    setActive(prev => (prev === i ? null : i));
  };

  return (
    <div className={styles.faqSection}>
      <div className={styles.container}>
        <h1 className={styles.title}>Frequently Asked Questions</h1>
        <div className={styles.faqList}>
          {faqs.map((item, index) => (
            <div
              key={index}
              className={`${styles.faqItem} ${active === index ? styles.active : ''}`}
              onClick={() => toggle(index)}
            >
              <div className={styles.questionRow}>
                <span>{item.q}</span>
                {active === index ? <Minus size={20} /> : <Plus size={20} />}
              </div>
              <div className={styles.answer}>
                {item.a}
              </div>
            </div>
          ))}
        </div>
        <p className={styles.note}>
          Didn’t find your answer? <a href="/contact-us">Contact Us Here</a>
        </p>
      </div>
    </div>
  );
};

export default FAQ;
