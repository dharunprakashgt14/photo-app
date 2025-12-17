import React from 'react';
import ReactDOM from 'react-dom/client';
import { Toaster } from 'sonner';
import AppRouter from './router/AppRouter';
import { AuthProvider } from './context/AuthContext';
import './index.css';

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <AuthProvider>
      <AppRouter />
      <Toaster richColors position="top-right" />
    </AuthProvider>
  </React.StrictMode>
);


