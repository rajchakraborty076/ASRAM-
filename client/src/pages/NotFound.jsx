import React from 'react';
import { Link } from 'react-router-dom';
import { Landmark, ArrowLeft } from 'lucide-react';

const NotFound = () => {
  return (
    <div style={{
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'center',
      minHeight: '70vh',
      textAlign: 'center',
      padding: '2rem'
    }}>
      <Landmark size={80} color="var(--primary-color)" style={{ marginBottom: '1.5rem', opacity: 0.8 }} />
      <h1 style={{ fontSize: '3rem', fontWeight: 800, color: 'var(--primary-color)', marginBottom: '1rem' }}>404</h1>
      <h2 style={{ fontSize: '1.5rem', fontWeight: 700, marginBottom: '1rem' }}>Page Not Found</h2>
      <p style={{ color: 'var(--text-muted)', maxWidth: '480px', marginBottom: '2rem' }}>
        The page you are looking for does not exist or has been moved. Check the URL or navigate back to the main portal.
      </p>
      <Link to="/" className="btn btn-primary">
        <ArrowLeft size={16} /> Back to Hub
      </Link>
    </div>
  );
};

export default NotFound;
