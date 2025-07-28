import React, { useEffect, useState } from 'react';
import styles from './JobModal.module.scss';
import { motion } from 'framer-motion';
import { Job } from '../../../types/Job';

interface Props {
  job: Job | null;
  onClose: () => void;
  onSave: (job: Job) => void;
}

const JobModal: React.FC<Props> = ({ job, onClose, onSave }) => {
  const [formData, setFormData] = useState<Job>({
    title: '',
    salary: 0,
    salaryType: 'per month',
    industry: '',
    location: '',
    type: 'WFH',
    experience: 0,
    description: '',
      applicants: []
  });

 useEffect(() => {
  if (job) {
    setFormData({
      ...job,
      applicants: job.applicants ?? [], // ✅ fallback to empty array
    });
  }
}, [job]);


  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]:
        name === 'salary' || name === 'experience' ? parseInt(value) || 0 : value,
    }));
  };

  const handleSubmit = () => {
    if (!formData.title || !formData.description) {
      alert('Please fill all required fields');
      return;
    }
    onSave(formData);
  };

  const handleSalaryInput = (e: React.ChangeEvent<HTMLInputElement>) => {
  const input = e.target.value;

  // Allow only digits and commas
  const numericString = input.replace(/[^\d,]/g, '');

  // Remove all commas and parse the number
  const rawNumber = parseInt(numericString.replace(/,/g, ''), 10) || 0;

  setFormData((prev) => ({
    ...prev,
    salary: rawNumber,
  }));
};


  return (
    <motion.div className={styles.backdrop} initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
      <motion.div
        className={styles.modal}
        initial={{ scale: 0.8 }}
        animate={{ scale: 1 }}
        exit={{ scale: 0.8, opacity: 0 }}
      >
        <div className={styles.header}>
          <h2>{job ? 'Edit Job' : 'Create Job'}</h2>
          <button onClick={onClose}>✕</button>
        </div>

        <div className={styles.form}>
  <div className={styles.formGroup}>
    <label htmlFor="title">Job Title</label>
    <input
      id="title"
      name="title"
      placeholder="Job Title"
      value={formData.title}
      onChange={handleChange}
    />
  </div>

  <div className={`${styles.formGroup} ${styles.row}`}>
    <div>
      <label htmlFor="salary">Salary</label>
    <input
  name="salary"
  type="text"
  placeholder="Salary (e.g., 50,000)"
  value={formData.salary.toLocaleString()}
  onChange={handleSalaryInput}
/>

    </div>
    <div>
      <label htmlFor="salaryType">Salary Type</label>
      <select
        id="salaryType"
        name="salaryType"
        value={formData.salaryType}
        onChange={handleChange}
      >
        <option value="per month">Per Month</option>
        <option value="per year">Per Year</option>
      </select>
    </div>
  </div>

  <div className={styles.formGroup}>
    <label htmlFor="industry">Industry</label>
    <input
      id="industry"
      name="industry"
      placeholder="Industry"
      value={formData.industry}
      onChange={handleChange}
    />
  </div>

  <div className={styles.formGroup}>
    <label htmlFor="location">Location</label>
    <input
      id="location"
      name="location"
      placeholder="Location"
      value={formData.location}
      onChange={handleChange}
    />
  </div>

  <div className={styles.formGroup}>
    <label htmlFor="type">Work Type</label>
    <select
      id="type"
      name="type"
      value={formData.type}
      onChange={handleChange}
    >
      <option value="WFH">WFH</option>
      <option value="Offline">Offline</option>
      <option value="Hybrid">Hybrid</option>
    </select>
  </div>

  <div className={styles.formGroup}>
    <label htmlFor="experience">Experience (Years)</label>
    <input
      id="experience"
      name="experience"
      type="number"
      placeholder="Experience"
      value={formData.experience}
      onChange={handleChange}
    />
  </div>

  <div className={styles.formGroup}>
    <label htmlFor="description">Job Description</label>
    <textarea
      id="description"
      name="description"
      placeholder="Job Description"
      rows={5}
      value={formData.description}
      onChange={handleChange}
    />
  </div>
</div>

        <div className={styles.actions}>
          <button className={styles.cancel} onClick={onClose}>Cancel</button>
          <button className={styles.save} onClick={handleSubmit}>Save</button>
        </div>
      </motion.div>
    </motion.div>
  );
};

export default JobModal;
