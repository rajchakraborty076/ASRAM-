import React, { useContext } from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';
import { 
  LayoutDashboard, 
  Users, 
  School, 
  FileText, 
  MapPin, 
  CalendarDays, 
  UserCheck, 
  BarChart3, 
  LogOut, 
  ArrowLeft 
} from 'lucide-react';

const Sidebar = () => {
  const { user, logout, isAdmin } = useContext(AuthContext);
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  const navItemStyle = ({ isActive }) => ({
    display: 'flex',
    alignItems: 'center',
    gap: '0.75rem',
    padding: '0.75rem 1rem',
    borderRadius: 'var(--radius-md)',
    fontSize: '0.875rem',
    fontWeight: 600,
    textDecoration: 'none',
    color: isActive ? '#ffffff' : 'var(--text-muted)',
    backgroundColor: isActive ? 'var(--primary-color)' : 'transparent',
    transition: 'all var(--transition-fast)'
  });

  return (
    <aside style={{
      width: '260px',
      backgroundColor: '#ffffff',
      borderRight: '1px solid var(--border-color)',
      display: 'flex',
      flexDirection: 'column',
      height: '100vh',
      position: 'sticky',
      top: 0
    }}>
      {/* Sidebar Header */}
      <div style={{
        padding: '1.5rem',
        borderBottom: '1px solid var(--border-color)',
        display: 'flex',
        flexDirection: 'column',
        gap: '0.25rem'
      }}>
        <h2 style={{ fontSize: '1.125rem', fontWeight: 800, color: 'var(--primary-color)' }}>
          ASRAM CONSOLE
        </h2>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginTop: '0.5rem' }}>
          <div style={{
            width: '0.5rem',
            height: '0.5rem',
            borderRadius: '50%',
            backgroundColor: 'var(--success-color)'
          }}></div>
          <p style={{ fontSize: '0.75rem', color: 'var(--text-muted)', fontWeight: 600 }}>
            {user.role.toUpperCase()} MODE
          </p>
        </div>
      </div>

      {/* Navigation List */}
      <nav style={{
        flex: 1,
        padding: '1.5rem 1rem',
        display: 'flex',
        flexDirection: 'column',
        gap: '0.5rem',
        overflowY: 'auto'
      }}>
        <NavLink to="/admin/dashboard" style={navItemStyle}>
          <LayoutDashboard size={18} />
          <span>Overview</span>
        </NavLink>

        {/* Admin only */}
        {isAdmin && (
          <NavLink to="/admin/users" style={navItemStyle}>
            <Users size={18} />
            <span>Manage Users</span>
          </NavLink>
        )}

        <NavLink to="/admin/clubs" style={navItemStyle}>
          <School size={18} />
          <span>Manage Clubs</span>
        </NavLink>

        <NavLink to="/admin/enrollments" style={navItemStyle}>
          <UserCheck size={18} />
          <span>Enrollments</span>
        </NavLink>

        <NavLink to="/admin/notices" style={navItemStyle}>
          <FileText size={18} />
          <span>Manage Notices</span>
        </NavLink>

        {/* Admin only */}
        {isAdmin && (
          <NavLink to="/admin/facilities" style={navItemStyle}>
            <MapPin size={18} />
            <span>Manage Facilities</span>
          </NavLink>
        )}

        <NavLink to="/admin/events" style={navItemStyle}>
          <CalendarDays size={18} />
          <span>Manage Events</span>
        </NavLink>

        <NavLink to="/admin/reports" style={navItemStyle}>
          <BarChart3 size={18} />
          <span>Usage Reports</span>
        </NavLink>

        {isAdmin && (
          <NavLink to="/admin/logs" style={navItemStyle}>
            <FileText size={18} />
            <span>Audit Logs</span>
          </NavLink>
        )}

        <div style={{ margin: '1rem 0', borderBottom: '1px solid var(--border-color)' }}></div>

        {/* Switch portal */}
        {user.role === 'admin' && (
          <NavLink to="/student/dashboard" style={navItemStyle}>
            <ArrowLeft size={18} />
            <span>Student Hub</span>
          </NavLink>
        )}
      </nav>

      {/* Sidebar Footer */}
      <div style={{
        padding: '1rem',
        borderTop: '1px solid var(--border-color)',
        display: 'flex',
        flexDirection: 'column',
        gap: '0.75rem'
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
          <div style={{
            width: '2.5rem',
            height: '2.5rem',
            borderRadius: '50%',
            backgroundColor: 'var(--primary-light)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            fontWeight: 700,
            color: 'var(--primary-color)'
          }}>
            {user.name[0]}
          </div>
          <div style={{ minWidth: 0 }}>
            <p style={{ fontSize: '0.875rem', fontWeight: 700, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
              {user.name}
            </p>
            <p style={{ fontSize: '0.75rem', color: 'var(--text-muted)', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
              {user.email}
            </p>
          </div>
        </div>
        <button 
          onClick={handleLogout} 
          className="btn btn-secondary btn-full btn-sm"
          style={{ width: '100%' }}
        >
          <LogOut size={14} /> Log Out
        </button>
      </div>
    </aside>
  );
};

export default Sidebar;
