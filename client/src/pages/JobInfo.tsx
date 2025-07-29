import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import styles from './JobInfo.module.scss';
import { db, storage } from '../firebase/firebase';
import { doc, getDoc, setDoc } from 'firebase/firestore';
import { ref, uploadBytes, getDownloadURL } from 'firebase/storage';

const JobInfo = () => {
  const { id } = useParams();
  const jobId = id || '';

  const [job, setJob] = useState<any>(null);
  const [showModal, setShowModal] = useState(false);
  const [resumeFile, setResumeFile] = useState<File | null>(null);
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
          setJob({ id: docSnap.id, ...docSnap.data() });
        }
      } catch (err) {
        console.error('Failed to fetch job:', err);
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

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.fullName || !form.email || !form.phone || !resumeFile) {
      setError('All fields are required.');
      showSnackbar('Please fill in all fields.');
      return;
    }

    try {
      const storageRef = ref(storage, `resumes/${jobId}/${form.phone}`);
      await uploadBytes(storageRef, resumeFile);
      const resumeUrl = await getDownloadURL(storageRef);

      const applicantRef = doc(db, 'jobs', jobId, 'applicants', form.phone);
const applicantSnap = await getDoc(applicantRef);

if (applicantSnap.exists()) {
  showSnackbar('⚠️ You have already applied for this job.');
  return;
}

await setDoc(applicantRef, {
  fullName: form.fullName,
  email: form.email,
  phone: form.phone,
  resumeUrl,
  appliedAt: new Date(),
});


      setShowModal(false);
      showSnackbar('✅ Application submitted successfully!');
    } catch (err: unknown) {
      if (err instanceof Error && err.message.includes('already exists')) {
        showSnackbar('⚠️ You have already applied for this job.');
      } else {
        console.error('Application failed:', err);
        showSnackbar('❌ Something went wrong. Please try again.');
      }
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
      <p><strong>Experience:</strong> {job.experience} year{job.experience > 1 ? 's' : ''}</p>
      <p><strong>Salary:</strong> {job.salaryType === 'per year' ? `₹${(job.salary / 100000).toFixed(1)} LPA` : `₹${job.salary.toLocaleString()} / month`}</p>
      <div className={styles.desc}>
        <h2>Job Description</h2>
        <p>{job.description}</p>
      </div>
      <button className={styles.applyBtn} onClick={() => setShowModal(true)}>Apply Now</button>

      {showModal && (
        <div className={styles.modalOverlay} onClick={() => setShowModal(false)}>
          <div className={styles.modal} onClick={(e) => e.stopPropagation()}>
            <h2>Apply for {job.title}</h2>
            <form onSubmit={handleSubmit}>
              <label>Full Name</label>
              <input type="text" value={form.fullName} onChange={(e) => setForm({ ...form, fullName: e.target.value })} required />

              <label>Email</label>
              <input type="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} required />

              <label>Phone</label>
              <input type="tel" value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} required />

              <label>Upload Resume (Max 2MB)</label>
              <input type="file" accept=".pdf,.doc,.docx" onChange={handleResumeChange} required />
              {error && <p className={styles.error}>{error}</p>}

              <button type="submit" className={styles.submitBtn}>Submit Application</button>
            </form>
            <button className={styles.closeBtn} onClick={() => setShowModal(false)}>×</button>
          </div>
        </div>
      )}

      {snackbar && <div className={styles.snackbar}>{snackbar}</div>}
    </div>
  );
};

export default JobInfo;
