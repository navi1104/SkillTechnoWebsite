import React, { useState, useEffect } from 'react';
import styles from './CourseManager.module.scss';
import { collection, onSnapshot, deleteDoc, doc } from 'firebase/firestore';
import { db } from '../../firebase/firebase';
import { Course } from '../../types/Course';
import CourseModal from './components/CourseModal';


const CourseManager = () => {
  const [courses, setCourses] = useState<Course[]>([]);
  const [selectedCourse, setSelectedCourse] = useState<Course | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  useEffect(() => {
    const unsub = onSnapshot(collection(db, 'courses'), (snap) => {
      const data = snap.docs.map(doc => ({ id: doc.id, ...doc.data() } as Course));
      setCourses(data);
    });
    return () => unsub();
  }, []);

  const handleDelete = async (id: string) => {
    if (confirm('Are you sure you want to delete this course?')) {
      await deleteDoc(doc(db, 'courses', id));
    }
  };

  return (
    <div className={styles.page}>
      <h1>Course Manager</h1>
      <button onClick={() => { setSelectedCourse(null); setIsModalOpen(true); }}>+ New Course</button>
      <div className={styles.grid}>
        {courses.map(course => (
          <div key={course.id} className={styles.card}>
            <img src={course.imageUrl} alt={course.name} />
            <h2>{course.name}</h2>
            <p><strong>Mode:</strong> {course.mode}</p>
            <p><strong>Duration:</strong> {course.duration}</p>
            <button onClick={() => { setSelectedCourse(course); setIsModalOpen(true); }}>Edit</button>
            <button onClick={() => handleDelete(course.id!)}>Delete</button>
          </div>
        ))}
      </div>

      {isModalOpen && (
        <CourseModal
          initialData={selectedCourse}
          onClose={() => setIsModalOpen(false)}
        />
      )}
    </div>
  );
};

export default CourseManager;
