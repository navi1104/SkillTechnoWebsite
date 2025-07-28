// import React, { useState } from 'react';
// import { Link } from 'react-router-dom';
// import styles from './Careers.module.scss';
// import { db } from '../firebase/firebase';
// import { collection, getDocs } from 'firebase/firestore';
// import { Job } from '../types/Job';

// const Careers = () => {
//   const [searchTerm, setSearchTerm] = useState('');

//   const jobs = [
//     {
//       id: '1',
//       title: 'Full Stack Developer',
//       location: 'Bangalore',
//       type: 'Hybrid',
//       experience: '1-2 years',
//       salary: '₹8 - ₹10 LPA',
//     },
//     {
//       id: '2',
//       title: 'HR Executive',
//       location: 'Chennai',
//       type: 'Offline',
//       experience: '0-1 year',
//       salary: '₹3 - ₹4 LPA',
//     },
//     {
//       id: '3',
//       title: 'Data Analyst',
//       location: 'Remote',
//       type: 'WFH',
//       experience: '0-2 years',
//       salary: '₹5 - ₹7 LPA',
//     },
//   ];

//   const filteredJobs = jobs.filter((job) =>
//     `${job.title} ${job.location} ${job.type} ${job.experience}`
//       .toLowerCase()
//       .includes(searchTerm.toLowerCase())
//   );

//   return (
//     <div className={styles.careersPage}>
//       <h1 className={styles.heading}>Current Openings</h1>
//       <p className={styles.sub}>Explore exciting career opportunities with us.</p>

//       <input
//         type="text"
//         placeholder="Search jobs by title, location, or experience..."
//         className={styles.searchBar}
//         value={searchTerm}
//         onChange={(e) => setSearchTerm(e.target.value)}
//       />

//       <div className={styles.jobList}>
//         {filteredJobs.length > 0 ? (
//           filteredJobs.map((job) => (
//             <Link to={`/careers/${job.id}`} className={styles.jobItem} key={job.id}>
//               <div className={styles.infoSection}>
//                 <h2>{job.title}</h2>
//                 <p className={styles.meta}>
//                   <span>{job.location}</span> • <span>{job.type}</span> • <span>{job.experience}</span>
//                 </p>
//               </div>
//               <div className={styles.salarySection}>
//                 <p className={styles.salary}>{job.salary}</p>
//                 <span className={styles.cta}>View Details →</span>
//               </div>
//             </Link>
//           ))
//         ) : (
//           <p className={styles.noResults}>No jobs match your search.</p>
//         )}
//       </div>
//     </div>
//   );
// };

// export default Careers;

import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import styles from './Careers.module.scss';
import { db } from '../firebase/firebase';
import { collection, getDocs } from 'firebase/firestore';
import { Job } from '../types/Job';

const Careers = () => {
  const [jobs, setJobs] = useState<Job[]>([]);
  const [searchTerm, setSearchTerm] = useState('');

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
      }
    };

    fetchJobs();
  }, []);

  const filteredJobs = jobs.filter((job) =>
    `${job.title} ${job.location} ${job.type} ${job.experience}`
      .toLowerCase()
      .includes(searchTerm.toLowerCase())
  );

  return (
    <div className={styles.careersPage}>
      <h1 className={styles.heading}>Current Openings</h1>
      <p className={styles.sub}>Explore exciting career opportunities with us.</p>

      <input
        type="text"
        placeholder="Search jobs by title, location, or experience..."
        className={styles.searchBar}
        value={searchTerm}
        onChange={(e) => setSearchTerm(e.target.value)}
      />

      <div className={styles.jobList}>
        {filteredJobs.length > 0 ? (
          filteredJobs.map((job) => (
            <Link to={`/careers/${job.id}`} className={styles.jobItem} key={job.id}>
              <div className={styles.infoSection}>
                <h2>{job.title}</h2>
                <p className={styles.meta}>
                  <span>{job.location}</span> • <span>{job.type}</span> •{' '}
                  <span>{job.experience} year{job.experience > 1 ? 's' : ''}</span>
                </p>
              </div>
              <div className={styles.salarySection}>
                <p className={styles.salary}>
                  {job.salaryType === 'per year'
                    ? `₹${(job.salary / 100000).toFixed(1)} LPA`
                    : `₹${job.salary.toLocaleString()} / month`}
                </p>
                <span className={styles.cta}>View Details →</span>
              </div>
            </Link>
          ))
        ) : (
          <p className={styles.noResults}>No jobs match your search.</p>
        )}
      </div>
    </div>
  );
};

export default Careers;

