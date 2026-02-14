import React, { useEffect, useState } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import styles from './JobInfo.module.scss';
import { db, storage } from '../firebase/firebase';
import { doc, getDoc, setDoc } from 'firebase/firestore';
import { ref, uploadBytes, getDownloadURL } from 'firebase/storage';

// EmailJS Configuration - Add your credentials
const EMAILJS_SERVICE_ID = 'YOUR_SERVICE_ID';
const EMAILJS_TEMPLATE_ID = 'YOUR_TEMPLATE_ID';
const EMAILJS_PUBLIC_KEY = 'YOUR_PUBLIC_KEY';
const WHATSAPP_NUMBER = '919876543210';

interface Job {
  id: string;
  title: string;
  location: string;
  type: string;
  experience: number;
  salary: number;
  salaryType: string;
  description: string;
}

const JobInfo = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const jobId = id || '';

  const [job, setJob] = useState<Job | null>(null);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [showErrorModal, setShowErrorModal] = useState(false);
  const [resumeFile, setResumeFile] = useState<File | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');
  const [snackbar, setSnackbar] = useState('');

  const [form, setForm] = useState({
    fullName: '',
    email: '',
    phone: '',
  });

  useEffect(() => {
    const fetchJob = async () => {
      if (!jobId) return;
      try {
        const docRef = doc(db, 'jobs', jobId);
        const docSnap = await getDoc(docRef);
        if (docSnap.exists()) {
          setJob({ id: docSnap.id, ...docSnap.data() } as Job);
        }
      } catch (err) {
        console.error('Failed to fetch job:', err);
      } finally {
        setLoading(false);
      }
    };

    fetchJob();
  }, [jobId]);

  const showSnackbar = (msg: string) => {
    setSnackbar(msg);
    setTimeout(() => setSnackbar(''), 3000);
  };

  const handleResumeChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file && file.size > 2 * 1024 * 1024) {
      setError('Resume must be under 2MB');
      setResumeFile(null);
    } else {
      setError('');
      setResumeFile(file || null);
    }
  };

  const sendEmailNotification = async (resumeUrl: string) => {
    try {
      const templateParams = {
        job_title: job?.title,
        candidate_name: form.fullName,
        candidate_email: form.email,
        candidate_phone: form.phone,
        resume_url: resumeUrl,
        to_email: 'navanitkrishkm@gmail.com',
      };

      const response = await fetch('https://api.emailjs.com/api/v1.0/email/send', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          service_id: "service_vjfk1wk",
          template_id: "template_h9qfkd5",
          user_id: "JZDRWbGQlU7SAhZvm",
          template_params: templateParams,
        }),
      });

      if (response.ok) {
        return true;
      } else {
        console.error('EmailJS API Error:', await response.text());
        return false;
      }
    } catch (error) {
      console.error('EmailJS Error:', error);
      return false;
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!form.fullName || !form.email || !form.phone || !resumeFile) {
      setError('All fields are required.');
      showSnackbar('Please fill in all fields.');
      return;
    }

    setSubmitting(true);
    setError('');

    try {
      const applicantRef = doc(db, 'jobs', jobId, 'applicants', form.phone);
      const applicantSnap = await getDoc(applicantRef);

      if (applicantSnap.exists()) {
        showSnackbar('⚠️ You have already applied for this job.');
        setSubmitting(false);
        return;
      }

      const timestamp = Date.now();
      const storageRef = ref(storage, `resumes/${jobId}/${form.phone}_${timestamp}.pdf`);
      await uploadBytes(storageRef, resumeFile);
      const resumeUrl = await getDownloadURL(storageRef);

      await setDoc(applicantRef, {
        fullName: form.fullName,
        email: form.email,
        phone: form.phone,
        resumeUrl,
        jobTitle: job?.title,
        appliedAt: new Date(),
      });

      const emailSent = await sendEmailNotification(resumeUrl);

      if (!emailSent) {
        setShowModal(false);
        setShowErrorModal(true);
        setSubmitting(false);
        return;
      }

      setShowModal(false);
      showSnackbar('✅ Application submitted successfully!');
      setForm({ fullName: '', email: '', phone: '' });
      setResumeFile(null);
      setSubmitting(false);

    } catch (err) {
      console.error('Application failed:', err);
      setShowModal(false);
      setShowErrorModal(true);
      setSubmitting(false);
    }
  };

  const handleWhatsAppContact = () => {
    const message = `Hi, I'm interested in applying for the ${job?.title} position. My application submission encountered an issue.`;
    const whatsappUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
    window.open(whatsappUrl, '_blank');
    setShowErrorModal(false);
  };

  if (loading) {
    return (
      <div className={styles.loadingContainer}>
        <div className={styles.spinner}></div>
      </div>
    );
  }

  if (!job) {
    return (
      <div className={styles.errorContainer}>
        <h2>Job Not Found</h2>
        <p>The job posting you're looking for doesn't exist.</p>
        <Link to="/careers" className={styles.backButton}>Back to Careers</Link>
      </div>
    );
  }

  return (
    <div className={styles.jobInfo}>
      <section className={styles.hero}>
        <div className={styles.heroContainer}>
          <button onClick={() => navigate('/careers')} className={styles.backButton}>
            ← Back to All Jobs
          </button>
          <h1>{job.title}</h1>
          <div className={styles.metaInfo}>
            <span className={styles.metaItem}>
              <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
                <path d="M10 9C11.6569 9 13 7.65685 13 6C13 4.34315 11.6569 3 10 3C8.34315 3 7 4.34315 7 6C7 7.65685 8.34315 9 10 9Z" stroke="currentColor" strokeWidth="1.5"/>
                <path d="M3 16C3 13.2386 5.23858 11 8 11H12C14.7614 11 17 13.2386 17 16V17H3V16Z" stroke="currentColor" strokeWidth="1.5"/>
              </svg>
              {job.experience} year{job.experience > 1 ? 's' : ''} experience
            </span>
            <span className={styles.metaItem}>
              <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
                <path d="M10 18C14.4183 18 18 14.4183 18 10C18 5.58172 14.4183 2 10 2C5.58172 2 2 5.58172 2 10C2 14.4183 5.58172 18 10 18Z" stroke="currentColor" strokeWidth="1.5"/>
                <path d="M10 6V10L13 11" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
              </svg>
              {job.location}
            </span>
            <span className={styles.typeBadge}>{job.type}</span>
          </div>
          <div className={styles.salary}>
            {job.salaryType === 'per year'
              ? `₹${(job.salary / 100000).toFixed(1)} LPA`
              : `₹${job.salary.toLocaleString()} /month`}
          </div>
        </div>
      </section>

      <section className={styles.mainSection}>
        <div className={styles.container}>
          <div className={styles.content}>
            <h2>Job Description</h2>
            <p className={styles.description}>{job.description}</p>
          </div>

          <div className={styles.applySection}>
            <button className={styles.applyBtn} onClick={() => setShowModal(true)}>
              Apply for this Position
            </button>
          </div>
        </div>
      </section>

      {showModal && (
        <div className={styles.modalOverlay} onClick={() => !submitting && setShowModal(false)}>
          <div className={styles.modal} onClick={(e) => e.stopPropagation()}>
            <button className={styles.closeBtn} onClick={() => !submitting && setShowModal(false)} disabled={submitting}>
              ×
            </button>
            <h2>Apply for {job.title}</h2>
            <form onSubmit={handleSubmit}>
              <div className={styles.formGroup}>
                <label>Full Name *</label>
                <input
                  type="text"
                  value={form.fullName}
                  onChange={(e) => setForm({ ...form, fullName: e.target.value })}
                  required
                  disabled={submitting}
                />
              </div>

              <div className={styles.formGroup}>
                <label>Email *</label>
                <input
                  type="email"
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  required
                  disabled={submitting}
                />
              </div>

              <div className={styles.formGroup}>
                <label>Phone Number *</label>
                <input
                  type="tel"
                  value={form.phone}
                  onChange={(e) => setForm({ ...form, phone: e.target.value })}
                  required
                  disabled={submitting}
                />
              </div>

              <div className={styles.formGroup}>
                <label>Upload Resume * (PDF, DOC, DOCX - Max 2MB)</label>
                <input
                  type="file"
                  accept=".pdf,.doc,.docx"
                  onChange={handleResumeChange}
                  required
                  disabled={submitting}
                />
                {error && <p className={styles.error}>{error}</p>}
              </div>

              <button type="submit" className={styles.submitBtn} disabled={submitting}>
                {submitting ? 'Submitting...' : 'Submit Application'}
              </button>
            </form>
          </div>
        </div>
      )}

      {showErrorModal && (
        <div className={styles.modalOverlay} onClick={() => setShowErrorModal(false)}>
          <div className={styles.modal} onClick={(e) => e.stopPropagation()}>
            <button className={styles.closeBtn} onClick={() => setShowErrorModal(false)}>
              ×
            </button>
            <div className={styles.errorModalContent}>
              <div className={styles.errorIcon}>⚠️</div>
              <h2>Something Went Wrong</h2>
              <p>We couldn't submit your application at this time. Please try again or contact us directly on WhatsApp.</p>
              <div className={styles.errorActions}>
                <button onClick={handleWhatsAppContact} className={styles.whatsappBtn}>
                  <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
                    <path d="M10 2C5.58172 2 2 5.58172 2 10C2 11.8919 2.65661 13.6371 3.75735 15.0355L2.23223 17.7678C2.03562 18.1346 2.35341 18.5657 2.75735 18.4142L5.96447 17.2426C7.15492 18.0117 8.52823 18.5 10 18C14.4183 18 18 14.4183 18 10C18 5.58172 14.4183 2 10 2Z" stroke="currentColor" strokeWidth="1.5"/>
                    <path d="M7 9C7 8.44772 7.44772 8 8 8H12C12.5523 8 13 8.44772 13 9C13 9.55228 12.5523 10 12 10H8C7.44772 10 7 9.55228 7 9Z" fill="currentColor"/>
                    <path d="M7 12C7 11.4477 7.44772 11 8 11H10C10.5523 11 11 11.4477 11 12C11 12.5523 10.5523 13 10 13H8C7.44772 13 7 12.5523 7 12Z" fill="currentColor"/>
                  </svg>
                  Contact on WhatsApp
                </button>
                <button onClick={() => setShowErrorModal(false)} className={styles.cancelBtn}>
                  Close
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {snackbar && <div className={styles.snackbar}>{snackbar}</div>}
    </div>
  );
};

export default JobInfo;