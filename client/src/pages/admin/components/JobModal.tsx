import React, { useEffect, useState } from 'react';
import styles from './JobModal.module.scss';
import { motion } from 'framer-motion';
import { Job } from '../JobListings';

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
  });

  useEffect(() => {
    if (job) setFormData(job);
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
          <input name="title" placeholder="Job Title" value={formData.title} onChange={handleChange} />
          <div className={styles.row}>
            <input
              name="salary"
              type="number"
              placeholder="Salary"
              value={formData.salary}
              onChange={handleChange}
            />
            <select name="salaryType" value={formData.salaryType} onChange={handleChange}>
              <option value="per month">Per Month</option>
              <option value="per year">Per Year</option>
            </select>
          </div>
          <input name="industry" placeholder="Industry" value={formData.industry} onChange={handleChange} />
          <input name="location" placeholder="Location" value={formData.location} onChange={handleChange} />
          <select name="type" value={formData.type} onChange={handleChange}>
            <option value="WFH">WFH</option>
            <option value="Offline">Offline</option>
            <option value="Hybrid">Hybrid</option>
          </select>
          <input
            name="experience"
            type="number"
            placeholder="Experience (in years)"
            value={formData.experience}
            onChange={handleChange}
          />
          <textarea
            name="description"
            placeholder="Job Description"
            rows={5}
            value={formData.description}
            onChange={handleChange}
          />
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
