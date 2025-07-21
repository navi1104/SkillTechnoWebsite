import React, { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import styles from './JobInfo.module.scss';

const jobDetails = {
  '1': {
    title: 'Full Stack Developer',
    location: 'Bangalore',
    type: 'Hybrid',
    experience: '1-2 years',
    salary: '₹8 - ₹10 LPA',
    description:
      'We are seeking a skilled Full Stack Developer with expertise in React and Node.js. You will work on scalable systems and high-performance applications.',
  },
  '2': {
    title: 'HR Executive',
    location: 'Chennai',
    type: 'Offline',
    experience: '0-1 year',
    salary: '₹3 - ₹4 LPA',
    description:
      'Looking for a proactive HR Executive to assist with hiring and onboarding. Excellent communication required.',
  },
};

const JobInfo = () => {
  const { id } = useParams();
  const job = jobDetails[id as '1' | '2'];
  const [showModal, setShowModal] = useState(false);
  const [resumeFile, setResumeFile] = useState<File | null>(null);
  const [error, setError] = useState('');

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

 if (!job) {
  return (
    <div className={styles.notFoundContainer}>
      <Link to="/careers" className={styles.back}>← Back to Careers</Link>
      <p className={styles.notFound}>Job not found.</p>
    </div>
  );
}

  return (
    <div className={styles.jobDetail}>
      <Link to="/careers" className={styles.back}>← Back to Careers</Link>
      <h1>{job.title}</h1>
      <p><strong>Location:</strong> {job.location}</p>
      <p><strong>Type:</strong> {job.type}</p>
      <p><strong>Experience:</strong> {job.experience}</p>
      <p><strong>Salary:</strong> {job.salary}</p>
      <div className={styles.desc}>
        <h2>Job Description</h2>
        <p>{job.description}</p>
      </div>
      <button className={styles.applyBtn} onClick={() => setShowModal(true)}>Apply Now</button>

      {showModal && (
        <div className={styles.modalOverlay} onClick={() => setShowModal(false)}>
          <div className={styles.modal} onClick={(e) => e.stopPropagation()}>
            <h2>Apply for {job.title}</h2>
            <form>
              <label>Full Name</label>
              <input type="text" placeholder="John Doe" required />

              <label>Email</label>
              <input type="email" placeholder="john@example.com" required />

              <label>Phone</label>
              <input type="tel" placeholder="+91XXXXXXXXXX" required />

              <label>Upload Resume (Max 2MB)</label>
              <input type="file" accept=".pdf,.doc,.docx" onChange={handleResumeChange} required />
              {error && <p className={styles.error}>{error}</p>}

              <button type="submit" className={styles.submitBtn}>Submit Application</button>
            </form>
            <button className={styles.closeBtn} onClick={() => setShowModal(false)}>×</button>
          </div>
        </div>
      )}
    </div>
  );
};

export default JobInfo;
