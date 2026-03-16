// src/pages/AdminLogin.tsx
import React, { useEffect } from 'react';
import { signInWithPopup } from 'firebase/auth';
import { auth, provider } from '../firebase/firebase';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import styles from './AdminLogin.module.scss';
import { FirebaseError } from 'firebase/app';


const ADMIN_EMAIL = import.meta.env.VITE_ADMIN_EMAIL;

const AdminLogin = () => {
  const navigate = useNavigate();
  const { user } = useAuth();

  // Auto-redirect if already logged in as admin
  useEffect(() => {
    if (user?.email === ADMIN_EMAIL) {
      navigate('/admin');
    }
  }, [user, navigate]);

  const handleLogin = async () => {
    try {
      const result = await signInWithPopup(auth, provider);

      const email = result?.user?.email;

      if (!email) {
        alert('Login failed: No email found.');
        return;
      }

      if (email !== ADMIN_EMAIL) {
        alert('Access Denied: You are not the authorized admin.');
        // Optional: sign out immediately if unauthorized
        await auth.signOut();
        return;
      }

      // Redirect to admin dashboard
      navigate('/admin');

    } catch (error) {
  if (error instanceof FirebaseError) {
    if (error.code === 'auth/popup-closed-by-user') {
      alert('You closed the popup without signing in.');
    } else if (error.code === 'auth/cancelled-popup-request') {
      alert('Login popup was cancelled. Try again.');
    } else {
      console.error('Login failed:', error);
      alert('Login failed. Please try again.');
    }
  } else {
    console.error('Unknown login error:', error);
    alert('Something went wrong. Please try again.');
  }
    }}

  return (
    <div className={styles.container}>
      <div className={styles.card}>
        <h2 className={styles.heading}>Admin Login</h2>
        <button className={styles.button} onClick={handleLogin}>
          Sign in with Google
        </button>
      </div>
    </div>
  );
};

export default AdminLogin;
