// client/src/main.tsx or main.jsx
import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';
import { BrowserRouter } from 'react-router-dom';
import { CssBaseline } from '@mui/material';
import { AuthProvider } from './context/AuthContext';
ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <BrowserRouter>
      <CssBaseline /> {/* This resets default browser styles */}
    <AuthProvider>
      
  <App />

    </AuthProvider>
    </BrowserRouter>
  </React.StrictMode>
);
