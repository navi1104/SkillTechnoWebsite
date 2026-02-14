import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import styles from './Careers.module.scss';
import { db } from '../firebase/firebase';
import { collection, getDocs } from 'firebase/firestore';
import { Job } from '../types/Job';

const Careers = () => {
  const [jobs, setJobs] = useState<Job[]>([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [loading, setLoading] = useState(true);
  const [typeFilter, setTypeFilter] = useState<string>('all');

  useEffect(() => {
    const fetchJobs = async () => {
      try {
        const snapshot = await getDocs(collection(db, 'jobs'));
        const fetchedJobs: Job[] = snapshot.docs.map((doc) => ({
          ...(doc.data() as Job),
          id: doc.id,
        }));
        setJobs(fetchedJobs);
      } catch (err) {
        console.error('Error fetching jobs:', err);
      } finally {
        setLoading(false);
      }
    };

    fetchJobs();
  }, []);

  const filteredJobs = jobs.filter((job) => {
    const matchesSearch = `${job.title} ${job.location} ${job.type} ${job.experience}`
      .toLowerCase()
      .includes(searchTerm.toLowerCase());
    
    const matchesType = typeFilter === 'all' || job.type.toLowerCase() === typeFilter.toLowerCase();
    
    return matchesSearch && matchesType;
  });

  const jobTypes = ['all', 'hybrid', 'offline', 'wfh', 'remote'];

  return (
    <div className={styles.careersPage}>
      {/* Hero Section */}
      <section className={styles.hero}>
        <div className={styles.heroContainer}>
          <h1>Join Our Team</h1>
          <p>Discover opportunities to grow your career with Skill Techno</p>
          <div className={styles.stats}>
            <div className={styles.stat}>
              <span className={styles.statNumber}>{jobs.length}</span>
              <span className={styles.statLabel}>Open Positions</span>
            </div>
            <div className={styles.stat}>
              <span className={styles.statNumber}>15+</span>
              <span className={styles.statLabel}>Years in Business</span>
            </div>
            <div className={styles.stat}>
              <span className={styles.statNumber}>200+</span>
              <span className={styles.statLabel}>Team Members</span>
            </div>
          </div>
        </div>
      </section>

      {/* Jobs Section */}
      <section className={styles.jobsSection}>
        <div className={styles.container}>
          {/* Search & Filters */}
          <div className={styles.searchContainer}>
            <input
              type="text"
              placeholder="Search by job title, location, or experience..."
              className={styles.searchBar}
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
            
            <div className={styles.filters}>
              {jobTypes.map((type) => (
                <button
                  key={type}
                  className={`${styles.filterBtn} ${typeFilter === type ? styles.active : ''}`}
                  onClick={() => setTypeFilter(type)}
                >
                  {type.charAt(0).toUpperCase() + type.slice(1)}
                </button>
              ))}
            </div>
          </div>

          {/* Job Listings */}
          {loading ? (
            <div className={styles.loadingState}>
              <div className={styles.spinner}></div>
              <p>Loading positions...</p>
            </div>
          ) : (
            <div className={styles.jobList}>
              {filteredJobs.length > 0 ? (
                filteredJobs.map((job) => (
                  <Link to={`/careers/${job.id}`} className={styles.jobCard} key={job.id}>
                    <div className={styles.jobHeader}>
                      <div>
                        <h2>{job.title}</h2>
                        <div className={styles.jobMeta}>
                          <span className={styles.metaItem}>
                            <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                              <path d="M8 14C11.3137 14 14 11.3137 14 8C14 4.68629 11.3137 2 8 2C4.68629 2 2 4.68629 2 8C2 11.3137 4.68629 14 8 14Z" stroke="currentColor" strokeWidth="1.5"/>
                              <path d="M8 4V8L11 9" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
                            </svg>
                            {job.experience} year{job.experience > 1 ? 's' : ''}
                          </span>
                          <span className={styles.metaItem}>
                            <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                              <path d="M8 14C11.3137 14 14 11.3137 14 8C14 4.68629 11.3137 2 8 2C4.68629 2 2 4.68629 2 8C2 11.3137 4.68629 14 8 14Z" stroke="currentColor" strokeWidth="1.5"/>
                              <path d="M8 5V8H11" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
                            </svg>
                            {job.location}
                          </span>
                          <span className={`${styles.metaItem} ${styles.typeBadge}`}>
                            {job.type}
                          </span>
                        </div>
                      </div>
                      <div className={styles.salarySection}>
                        <span className={styles.salary}>
                          {job.salaryType === 'per year'
                            ? `₹${(job.salary / 100000).toFixed(1)} LPA`
                            : `₹${job.salary.toLocaleString()} /mo`}
                        </span>
                      </div>
                    </div>
                    <div className={styles.jobFooter}>
                      <span className={styles.viewDetails}>
                        View Details
                        <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                          <path d="M3 8H13M13 8L9 4M13 8L9 12" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                        </svg>
                      </span>
                    </div>
                  </Link>
                ))
              ) : (
                <div className={styles.emptyState}>
                  <div className={styles.emptyIcon}>🔍</div>
                  <h3>No positions found</h3>
                  <p>Try adjusting your search or filters</p>
                  <button onClick={() => { setSearchTerm(''); setTypeFilter('all'); }} className={styles.clearBtn}>
                    Clear Filters
                  </button>
                </div>
              )}
            </div>
          )}
        </div>
      </section>

      {/* CTA Section */}
      <section className={styles.ctaSection}>
        <div className={styles.ctaContainer}>
          <h2>Don't See the Right Role?</h2>
          <p>Send us your resume and we'll keep you in mind for future opportunities</p>
          <Link to="/contact-us" className={styles.ctaButton}>
            Get in Touch
          </Link>
        </div>
      </section>
    </div>
  );
};

export default Careers;