// import React from 'react';
// import styles from './Training.module.scss';
// import { Link } from 'react-router-dom';

// const placeholderImage = 'https://imgs.search.brave.com/Mc9F9IiXCpuNRGDHVq3pqeOZT5GvKYAlSB3gGLaJkdE/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly9pLnBp/bmltZy5jb20vb3Jp/Z2luYWxzL2NjLzFj/LzhkL2NjMWM4ZDFi/MzdhOWQ2N2Q4MmVi/MzQyMzlhMmJlNDBh/LmpwZw';

// const courses = [
//   // Offline Courses
//   {
//     id: 'spoken-english',
//     name: 'Spoken English',
//     mode: 'Offline',
//     image: placeholderImage,
//   },
//   {
//     id: 'spoken-hindi',
//     name: 'Spoken Hindi',
//     mode: 'Offline',
//     image: placeholderImage,
//   },
//   {
//     id: 'ielts-coaching',
//     name: 'IELTS Coaching',
//     mode: 'Offline',
//     image: placeholderImage,
//   },
//   {
//     id: 'corporate-training',
//     name: 'Corporate Training',
//     mode: 'Offline',
//     image: placeholderImage,
//   },
//   {
//     id: 'communicative-english',
//     name: 'Communicative English',
//     mode: 'Offline',
//     image: placeholderImage,
//   },
//   {
//     id: 'interview-skills',
//     name: 'Interview Skills',
//     mode: 'Offline',
//     image: placeholderImage,
//   },
//   // Online Courses
//   {
//     id: 'pte',
//     name: 'PTE',
//     mode: 'Online',
//     image: placeholderImage,
//   },
//   {
//     id: 'duolingo',
//     name: 'Duolingo',
//     mode: 'Online',
//     image: placeholderImage,
//   },
//   {
//     id: 'ielts-online',
//     name: 'IELTS',
//     mode: 'Online',
//     image: placeholderImage,
//   },
//   {
//     id: 'gre',
//     name: 'GRE',
//     mode: 'Online',
//     image: placeholderImage,
//   },
// ];


// const Training = () => {
//   const offlineCourses = courses.filter((course) => course.mode === 'Offline');
//   const onlineCourses = courses.filter((course) => course.mode === 'Online');

//   return (
//     <div className={styles.trainingPage}>
//       <div className={styles.section}>
//         <h1>Offline Coaching</h1>
//         <div className={styles.divider} />
//         <div className={styles.cardGrid}>
//           {offlineCourses.map((course) => (
//             <Link
//               to={`/course-info/${course.id}`}
//               key={course.id}
//               className={styles.courseCard}
//             >
//               <img src={course.image} alt={course.name} />
//               <h2>{course.name}</h2>
//               <p>{course.mode} Mode</p>
//             </Link>
//           ))}
//         </div>
//       </div>

//       <div className={styles.section}>
//         <h1>Online Only Courses</h1>
//         <div className={styles.divider} />
//         <div className={styles.cardGrid}>
//           {onlineCourses.map((course) => (
//             <Link
//               to={`/course-info/${course.id}`}
//               key={course.id}
//               className={styles.courseCard}
//             >
//               <img src={course.image} alt={course.name} />
//               <h2>{course.name}</h2>
//               <p>{course.mode} Mode</p>
//             </Link>
//           ))}
//         </div>
//       </div>
//     </div>
//   );
// };

// export default Training;

import React from 'react';
import styles from './Training.module.scss';
import { Link } from 'react-router-dom';

const placeholderImage =
  'https://imgs.search.brave.com/Mc9F9IiXCpuNRGDHVq3pqeOZT5GvKYAlSB3gGLaJkdE/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly9pLnBp/bmltZy5jb20vb3Jp/Z2luYWxzL2NjLzFj/LzhkL2NjMWM4ZDFi/MzdhOWQ2N2Q4MmVi/MzQyMzlhMmJlNDBh/LmpwZw';

const courses = [
  { id: 'spoken-english', name: 'Spoken English', mode: 'Offline', image: placeholderImage },
  { id: 'spoken-hindi', name: 'Spoken Hindi', mode: 'Offline', image: placeholderImage },
  { id: 'ielts-coaching', name: 'IELTS Coaching', mode: 'Offline', image: placeholderImage },
  { id: 'corporate-training', name: 'Corporate Training', mode: 'Offline', image: placeholderImage },
  { id: 'communicative-english', name: 'Communicative English', mode: 'Offline', image: placeholderImage },
  { id: 'interview-skills', name: 'Interview Skills', mode: 'Offline', image: placeholderImage },
  { id: 'pte', name: 'PTE', mode: 'Online', image: placeholderImage },
  { id: 'duolingo', name: 'Duolingo', mode: 'Online', image: placeholderImage },
  { id: 'ielts-online', name: 'IELTS', mode: 'Online', image: placeholderImage },
  { id: 'gre', name: 'GRE', mode: 'Online', image: placeholderImage },
];

const Training = () => {
  const offlineCourses = courses.filter(course => course.mode === 'Offline');
  const onlineCourses = courses.filter(course => course.mode === 'Online');

  return (
    <div className={styles.trainingPage}>
      <div className={styles.section}>
        <h1>Offline Coaching</h1>
        <div className={styles.divider}></div>
        <div className={styles.cardGrid}>
          {offlineCourses.map(course => (
            <Link to={`/course-info/${course.id}`} key={course.id} className={styles.courseCard}>
              <img src={course.image} alt={course.name} />
              <h2>{course.name}</h2>
              <p>{course.mode} Mode</p>
            </Link>
          ))}
        </div>
      </div>

      <div className={styles.section}>
        <h1>Online Only Courses</h1>
        <div className={styles.divider}></div>
        <div className={styles.cardGrid}>
          {onlineCourses.map(course => (
            <Link to={`/course-info/${course.id}`} key={course.id} className={styles.courseCard}>
              <img src={course.image} alt={course.name} />
              <h2>{course.name}</h2>
              <p>{course.mode} Mode</p>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Training;

