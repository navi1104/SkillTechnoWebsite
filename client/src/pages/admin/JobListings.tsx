import React, { useEffect, useState } from 'react';
import styles from './JobListings.module.scss';
import { FiEdit2, FiTrash2, FiPlus } from 'react-icons/fi';
import { motion, AnimatePresence } from 'framer-motion';
import { db } from '../../firebase/firebase';
import {
  collection,
  addDoc,
  getDocs,
  deleteDoc,
doc,
  updateDoc,
} from 'firebase/firestore';
import JobModal from './components/JobModal';

export interface Job {
  id?: string;
  title: string;
  salary: number;
  salaryType: 'per month' | 'per year';
  industry: string;
  location: string;
  type: 'WFH' | 'Offline' | 'Hybrid';
  experience: number;
  description: string;
}

const JobListings: React.FC = () => {
  const [jobs, setJobs] = useState<Job[]>([]);
  const [modalOpen, setModalOpen] = useState(false);
  const [editJob, setEditJob] = useState<Job | null>(null);

  const fetchJobs = async () => {
    const snapshot = await getDocs(collection(db, 'jobs'));
    const jobData: Job[] = snapshot.docs.map((doc) => ({
      id: doc.id,
      ...doc.data(),
    })) as Job[];
    setJobs(jobData);
  };

  const handleDelete = async (id: string) => {
    const confirm = window.confirm('Are you sure you want to delete this job?');
    if (!confirm) return;
    await deleteDoc(doc(db, 'jobs', id));
    fetchJobs();
  };

const handleSave = async (job: Job) => {
  try {
    if (editJob && editJob.id) {
      // Editing an existing job
      const { id, ...jobData } = job;

      if (!id) {
        throw new Error("Missing job ID for update.");
      }

      const jobRef = doc(db, 'jobs', id); // now TypeScript knows id is string
      await updateDoc(jobRef, jobData);
    } else {
      // Creating a new job
      await addDoc(collection(db, 'jobs'), job);
    }

    setModalOpen(false);
    setEditJob(null);
    fetchJobs();
  } catch (error) {
    console.error("Error saving job:", error);
    alert("Something went wrong while saving the job.");
  }
};



  useEffect(() => {
    fetchJobs();
  }, []);

  return (
    <div className={styles.container}>
      <div className={styles.header}>
        <h2>Job Listings</h2>
        <button
          className={styles.addBtn}
          onClick={() => {
            setEditJob(null);
            setModalOpen(true);
          }}
        >
          <FiPlus /> Add Job
        </button>
      </div>

      <div className={styles.list}>
        {jobs.map((job) => (
          <motion.div
            key={job.id}
            className={styles.card}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <h3>{job.title}</h3>
            <p>
              💰 {job.salary} ({job.salaryType}) | 📍 {job.location} | 🏢{' '}
              {job.industry}
            </p>
            <p>🧑‍💼 {job.experience} yrs exp | {job.type}</p>
            <div className={styles.actions}>
              <FiEdit2 onClick={() => { setEditJob(job); setModalOpen(true); }} />
              <FiTrash2 onClick={() => job.id && handleDelete(job.id)} />
            </div>
          </motion.div>
        ))}
      </div>

      <AnimatePresence>
        {modalOpen && (
          <JobModal
            onClose={() => { setModalOpen(false); setEditJob(null); }}
            onSave={handleSave}
            job={editJob}
          />
        )}
      </AnimatePresence>
    </div>
  );
};

export default JobListings;
