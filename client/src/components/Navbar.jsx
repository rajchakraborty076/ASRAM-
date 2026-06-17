import React, { useContext, useState } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';
import { GraduationCap, LogOut, Search, User } from 'lucide-react';

const Navbar = () => {
  const { user, logout, isAuthenticated } = useContext(AuthContext);
  const navigate = useNavigate();
  const location = useLocation();

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  const handleNavClick = (e, id) => {
    if (location.pathname === '/') {
      e.preventDefault();
      const element = document.getElementById(id);
      if (element) {
        element.scrollIntoView({ behavior: 'smooth' });
        window.history.pushState(null, '', `/#${id}`);
      }
    }
  };

  const formatName = (fullName) => {
    if (!fullName) return '';
    const parts = fullName.split(' ');
    if (parts.length === 1) return parts[0];
    return `${parts[0][0]}. ${parts[parts.length - 1]}`; // e.g. "S. Reddy"
  };

  const isActive = (path) => location.pathname === path;

  return (
    <nav className="navbar-dark">
      <div className="navbar-container">
        {/* Logo and Brand */}
        <Link to="/" style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
          <div style={{
            width: '2.5rem',
            height: '2.5rem',
            borderRadius: 'var(--radius-md)',
            backgroundColor: 'var(--primary-color)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            boxShadow: 'var(--shadow-gold)'
          }}>
            <GraduationCap size={24} color="var(--navy-dark)" />
          </div>
          <div>
            <h1 style={{ fontSize: '1.25rem', fontWeight: 800, color: '#ffffff', letterSpacing: '-0.025em', lineHeight: 1.1 }}>
              ASRAM
            </h1>
            <p style={{ fontSize: '0.65rem', fontWeight: 600, color: 'var(--text-light)', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
              College Information Hub
            </p>
          </div>
        </Link>

        {/* Navigation Links */}
        <div className="nav-links">
          <Link to="/" className={`nav-link-dark ${isActive('/') ? 'active' : ''}`}>
            Home
          </Link>
          
          {isAuthenticated ? (
            user.role === 'student' ? (
              <>
                <Link to="/student/dashboard" className={`nav-link-dark ${location.pathname === '/student/dashboard' ? 'active' : ''}`}>
                  Dashboard
                </Link>
                <Link to="/student/notices" className={`nav-link-dark ${location.pathname === '/student/notices' ? 'active' : ''}`}>
                  Notice
                </Link>
                <Link to="/student/clubs" className={`nav-link-dark ${location.pathname === '/student/clubs' ? 'active' : ''}`}>
                  Clubs
                </Link>
                <Link to="/student/facilities" className={`nav-link-dark ${location.pathname === '/student/facilities' ? 'active' : ''}`}>
                  Facilities
                </Link>
                <Link to="/student/events" className={`nav-link-dark ${location.pathname === '/student/events' ? 'active' : ''}`}>
                  Events
                </Link>
              </>
            ) : (
              <Link to="/admin/dashboard" className={`nav-link-dark ${location.pathname.startsWith('/admin') ? 'active' : ''}`}>
                Admin Console
              </Link>
            )
          ) : (
            <>
              <a href="/#academics" onClick={(e) => handleNavClick(e, 'academics')} className="nav-link-dark">
                Academics
              </a>
              <a href="/#admissions" onClick={(e) => handleNavClick(e, 'admissions')} className="nav-link-dark">
                Admissions
              </a>
              <a href="/#news" onClick={(e) => handleNavClick(e, 'news')} className="nav-link-dark">
                News
              </a>
              <a href="/#campus" onClick={(e) => handleNavClick(e, 'campus')} className="nav-link-dark">
                Campus
              </a>
            </>
          )}
        </div>

        {/* Search and Profile Controls */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '1.5rem' }}>
          
          {/* Search bar */}
          <div className="search-input-wrapper">
            <Search size={14} color="var(--text-light)" style={{ position: 'absolute', left: '0.75rem', top: '50%', transform: 'translateY(-50%)' }} />
            <input
              type="text"
              placeholder="Search..."
              className="search-input-dark"
            />
          </div>

          {/* Profile controls */}
          {isAuthenticated ? (
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
              
              {/* User Avatar */}
              <Link to="/student/profile" style={{ display: 'flex', textDecoration: 'none' }}>
                <div style={{
                  width: '2.5rem',
                  height: '2.5rem',
                  borderRadius: '50%',
                  overflow: 'hidden',
                  backgroundColor: 'var(--primary-color)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  border: '1.5px solid var(--primary-color)',
                  transition: 'opacity 0.2s',
                  cursor: 'pointer'
                }}
                onMouseOver={(e) => e.currentTarget.style.opacity = '0.8'}
                onMouseOut={(e) => e.currentTarget.style.opacity = '1'}
                >
                  {user.profilePicture ? (
                    <img 
                      src={user.profilePicture} 
                      alt="avatar" 
                      style={{ width: '100%', height: '100%', objectFit: 'cover' }} 
                    />
                  ) : user.role === 'admin' ? (
                    // Show static avatar matching the design image or initials
                    <img 
                      src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=100&q=80" 
                      alt="avatar" 
                      style={{ width: '100%', height: '100%', objectFit: 'cover' }} 
                    />
                  ) : (
                    <User size={18} color="var(--navy-dark)" />
                  )}
                </div>
              </Link>

              {/* User Identity Info */}
              <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-start', minWidth: '60px' }}>
                <span style={{ fontSize: '0.8125rem', fontWeight: 700, color: '#ffffff', lineHeight: 1.1 }}>
                  {formatName(user.name)}
                </span>
                <button 
                  onClick={handleLogout} 
                  style={{ 
                    background: 'none', 
                    border: 'none', 
                    padding: 0, 
                    color: 'var(--primary-color)', 
                    fontSize: '0.7rem', 
                    fontWeight: 700, 
                    cursor: 'pointer',
                    textTransform: 'uppercase',
                    letterSpacing: '0.02em',
                    lineHeight: 1.1,
                    textAlign: 'left'
                  }}
                >
                  Logout
                </button>
              </div>

            </div>
          ) : (
            <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
              <Link to="/login" style={{ fontSize: '0.8125rem', fontWeight: 700, color: 'var(--text-light)' }}>
                Sign In
              </Link>
              <Link to="/register" className="btn btn-gold btn-sm" style={{ fontWeight: 700 }}>
                Join Hub
              </Link>
            </div>
          )}

        </div>
      </div>
    </nav>
  );
};

export default Navbar;
