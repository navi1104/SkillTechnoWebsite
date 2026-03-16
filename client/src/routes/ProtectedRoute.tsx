// src/routes/ProtectedRoute.tsx
// import { Navigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { JSX } from 'react';

const ADMIN_EMAIL = import.meta.env.VITE_ADMIN_EMAIL;

const ProtectedRoute = ({ children }: { children: JSX.Element }) => {
  const { user, loading } = useAuth();

  if (loading) return null; // or loading spinner

  if (!user || user.email !== ADMIN_EMAIL) {
    return <div style={{ padding: '2rem', textAlign: 'center' }}>Access Denied</div>;
  }

  return children;
};

export default ProtectedRoute;
