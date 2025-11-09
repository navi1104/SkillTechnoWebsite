import React, { useState } from 'react';
import styles from './CourseModal.module.scss';
import { addDoc, collection, doc, updateDoc } from 'firebase/firestore';
import { ref, uploadBytes, getDownloadURL } from 'firebase/storage';
import { db,storage } from '../../../firebase/firebase';
import { Course } from '../../../types/Course';

interface Props {
  initialData: Course | null;
  onClose: () => void;
}







const CourseModal = ({ initialData, onClose }: Props) => {
  const [formData, setFormData] = useState<Course>({
    name: initialData?.name || '',
    mode: initialData?.mode || '',
    duration: initialData?.duration || '',
    description: initialData?.description || '',
    imageUrl: initialData?.imageUrl || '',
  });

//   const [durationValue, setDurationValue] = useState('');
// const [durationUnit, setDurationUnit] = useState('weeks');
// const handleDurationChange = (e: React.ChangeEvent<HTMLInputElement>) => {
//   const value = e.target.value;
//   if (/^\d*$/.test(value)) setDurationValue(value); // Only allow numbers
// };



// const handleUnitChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
//   setDurationUnit(e.target.value);
// };

// parse and initialize duration state from initialData.duration
  const parseDuration = (d?: string) => {
    if (!d) return { value: '', unit: 'weeks' };
    const m = d.trim().match(/^(\d+)\s*(hours|days|weeks|months)?$/i);
    if (!m) return { value: '', unit: 'weeks' };
    return { value: m[1], unit: (m[2] || 'weeks').toLowerCase() };
  };

  const initialDur = parseDuration(initialData?.duration);
  const [durationValue, setDurationValue] = useState(initialDur.value);
  const [durationUnit, setDurationUnit] = useState(initialDur.unit);

  // keep formData.duration in sync with the numeric value + unit
  React.useEffect(() => {
    setFormData(fd => ({ ...fd, duration: durationValue ? `${durationValue} ${durationUnit}` : '' }));
  }, [durationValue, durationUnit]);

  const handleDurationChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    if (/^\d*$/.test(value)) setDurationValue(value); // Only allow numbers
  };

  const handleUnitChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    setDurationUnit(e.target.value);
  };
  const [uploading, setUploading] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleImageUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setUploading(true);
    const storageRef = ref(storage, `courses/${Date.now()}_${file.name}`);
    await uploadBytes(storageRef, file);
    const url = await getDownloadURL(storageRef);
    setFormData({ ...formData, imageUrl: url });
    setUploading(false);
  };

  const handleSubmit = async () => {
    console.log(formData)
    if (!formData.name || !formData.mode || !formData.duration || !formData.description || !formData.imageUrl) {
      alert('All fields are required');
      return;
    }

    if (initialData?.id) {
      const docRef = doc(db, 'courses', initialData.id);
      await updateDoc(docRef, { ...formData });
    } else {
      await addDoc(collection(db, 'courses'), formData);
    }

    onClose();
  };

return (
  <div className={styles.modalOverlay} onClick={onClose}>
    <div className={styles.modalContent} onClick={(e) => e.stopPropagation()}>
      <h2>{initialData ? 'Edit Course' : 'New Course'}</h2>

      <label>
        Course Name
        <input
          name="name"
          value={formData.name}
          onChange={handleChange}
          placeholder="Course Name"
        />
      </label>

      <label>
        Mode
        <div className={styles.radioGroup}>
          <label>
            <input
              type="radio"
              name="mode"
              value="Online"
              checked={formData.mode === 'Online'}
              onChange={handleChange}
            />
            Online
          </label>
          <label>
            <input
              type="radio"
              name="mode"
              value="Offline"
              checked={formData.mode === 'Offline'}
              onChange={handleChange}
            />
            Offline
          </label>
          <label>
            <input
              type="radio"
              name="mode"
              value="Offline & Online"
              checked={formData.mode === 'Offline & Online'}
              onChange={handleChange}
            />
            Both
          </label>
        </div>
      </label>

      <label>
        Duration
        <div className={styles.durationGroup}>
          <input
            type="text"
            name="durationValue"
            value={durationValue}
            onChange={handleDurationChange}
            placeholder="8"
          />
          <select
            name="durationUnit"
            value={durationUnit}
            onChange={handleUnitChange}
          >
            <option value="hours">Hours</option>
            <option value="days">Days</option>
            <option value="weeks">Weeks</option>
            <option value="months">Months</option>
          </select>
        </div>
      </label>

      <label>
        Description
        <textarea
          name="description"
          value={formData.description}
          onChange={handleChange}
          placeholder="Description"
        />
      </label>

      <label>
        Upload Image
        <input type="file" accept="image/*" onChange={handleImageUpload} />
      </label>

      {uploading ? (
        <p>Uploading...</p>
      ) : (
        formData.imageUrl && (
          <img
            src={formData.imageUrl}
            alt="Preview"
            className={styles.preview}
          />
        )
      )}

      <div className={styles.actions}>
        <button onClick={handleSubmit}>
          {initialData ? 'Update' : 'Create'}
        </button>
        <button className={styles.cancel} onClick={onClose}>
          Cancel
        </button>
      </div>
    </div>
  </div>
);


};

export default CourseModal;
