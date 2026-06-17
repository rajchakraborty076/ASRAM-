import React from 'react';
import { Outlet } from 'react-router-dom';
import Navbar from '../components/Navbar';

const StudentLayout = () => {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', minHeight: '100vh', backgroundColor: 'var(--bg-color)' }}>
      <Navbar />
      <main style={{ flex: 1, padding: '2rem 1.5rem', maxWidth: '1200px', width: '100%', margin: '0 auto' }}>
        <Outlet />
      </main>
      <footer style={{
        backgroundColor: '#ffffff',
        borderTop: '1px solid var(--border-color)',
        padding: '1.5rem',
        textAlign: 'center',
        fontSize: '0.875rem',
        color: 'var(--text-muted)',
        marginTop: 'auto'
      }}>
        © 2026 ASRAM College. All Rights Reserved. Project developed by Netaji Subhash Engineering College CSE B.Tech Group.
      </footer>
    </div>
  );
};

export default StudentLayout;
