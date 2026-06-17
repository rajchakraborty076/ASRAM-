import React, { useContext, useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { AuthContext } from '../../context/AuthContext';
import { api } from '../../utils/api';
import { 
  Bell, 
  Calendar, 
  Users, 
  GraduationCap, 
  ArrowRight, 
  FileText, 
  Clock, 
  CheckCircle, 
  AlertCircle 
} from 'lucide-react';

const Dashboard = () => {
  const { user } = useContext(AuthContext);
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchSummary = async () => {
      try {
        const res = await api.get('/dashboard/student-summary');
        if (res.success) {
          setData(res.data);
        }
      } catch (err) {
        setError(err.message || 'Failed to load dashboard statistics');
      } finally {
        setLoading(false);
      }
    };
    fetchSummary();
  }, []);

  if (loading) return <div style={{ textAlign: 'center', padding: '3rem', fontSize: '1.125rem' }}>Loading Student Hub...</div>;
  if (error) return <div className="alert alert-danger">{error}</div>;

  const { counts, recentNotices, upcomingEvents, myRecentEnrollments } = data || {};

  return (
    <div>
      {/* Welcome Message */}
      <div style={{
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: '2rem',
        flexWrap: 'wrap',
        gap: '1rem'
      }}>
        <div>
          <h1 style={{ fontSize: '2rem', fontWeight: 800, color: 'var(--primary-color)' }}>
            Welcome, {user?.name}!
          </h1>
          <p style={{ color: 'var(--text-muted)' }}>
            Roll No: {user?.rollNumber || 'N/A'} • {user?.department || 'General'}
          </p>
        </div>
        <div style={{ display: 'flex', gap: '0.5rem' }}>
          <span className="badge badge-info" style={{ padding: '0.5rem 1rem' }}>Active Session</span>
        </div>
      </div>

      {/* Stats Counter Grid */}
      <div className="grid-4" style={{ marginBottom: '3rem' }}>
        <div className="card" style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
          <div style={{ padding: '0.75rem', borderRadius: 'var(--radius-md)', backgroundColor: 'var(--primary-light)' }}>
            <Users size={24} color="var(--primary-color)" />
          </div>
          <div>
            <p style={{ fontSize: '0.75rem', color: 'var(--text-muted)', fontWeight: 600, textTransform: 'uppercase' }}>Enrolled Clubs</p>
            <h3 style={{ fontSize: '1.5rem', fontWeight: 800 }}>{counts?.approvedClubs || 0}</h3>
          </div>
        </div>

        <div className="card" style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
          <div style={{ padding: '0.75rem', borderRadius: 'var(--radius-md)', backgroundColor: 'var(--warning-light)' }}>
            <Clock size={24} color="var(--warning-color)" />
          </div>
          <div>
            <p style={{ fontSize: '0.75rem', color: 'var(--text-muted)', fontWeight: 600, textTransform: 'uppercase' }}>Pending Requests</p>
            <h3 style={{ fontSize: '1.5rem', fontWeight: 800 }}>{counts?.pendingClubs || 0}</h3>
          </div>
        </div>

        <div className="card" style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
          <div style={{ padding: '0.75rem', borderRadius: 'var(--radius-md)', backgroundColor: 'var(--success-light)' }}>
            <Bell size={24} color="var(--success-color)" />
          </div>
          <div>
            <p style={{ fontSize: '0.75rem', color: 'var(--text-muted)', fontWeight: 600, textTransform: 'uppercase' }}>Active Notices</p>
            <h3 style={{ fontSize: '1.5rem', fontWeight: 800 }}>{counts?.activeNotices || 0}</h3>
          </div>
        </div>

        <div className="card" style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
          <div style={{ padding: '0.75rem', borderRadius: 'var(--radius-md)', backgroundColor: 'var(--primary-light)' }}>
            <Calendar size={24} color="var(--primary-color)" />
          </div>
          <div>
            <p style={{ fontSize: '0.75rem', color: 'var(--text-muted)', fontWeight: 600, textTransform: 'uppercase' }}>Upcoming Events</p>
            <h3 style={{ fontSize: '1.5rem', fontWeight: 800 }}>{counts?.upcomingEvents || 0}</h3>
          </div>
        </div>
      </div>

      {/* Main Sections */}
      <div className="grid-2" style={{ alignItems: 'start', gap: '2rem' }}>
        
        {/* Left Column: Notices */}
        <div>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.25rem' }}>
            <h2 style={{ fontSize: '1.25rem', fontWeight: 800 }}>Recent Notices</h2>
            <Link to="/student/notices" style={{ fontSize: '0.875rem', fontWeight: 600, color: 'var(--primary-color)', display: 'flex', alignItems: 'center' }}>
              View Board <ArrowRight size={14} />
            </Link>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            {recentNotices?.length === 0 ? (
              <div className="card" style={{ textAlign: 'center', padding: '2rem', color: 'var(--text-muted)' }}>
                No active announcements at the moment.
              </div>
            ) : (
              recentNotices?.map((notice) => (
                <div key={notice._id} className="card" style={{ borderLeft: notice.priority === 'high' ? '4px solid var(--danger-color)' : '1px solid var(--border-color)' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.5rem' }}>
                    <span style={{ fontSize: '0.75rem', fontWeight: 600, color: 'var(--text-muted)' }}>{notice.category}</span>
                    <span className={`badge ${notice.priority === 'high' ? 'badge-rejected' : 'badge-info'}`} style={{ fontSize: '0.65rem' }}>
                      {notice.priority}
                    </span>
                  </div>
                  <h3 style={{ fontSize: '1rem', fontWeight: 700, marginBottom: '0.5rem' }}>{notice.title}</h3>
                  <p style={{ fontSize: '0.875rem', color: 'var(--text-muted)', display: '-webkit-box', WebkitLineClamp: 2, WebkitBoxOrient: 'vertical', overflow: 'hidden', marginBottom: '0.75rem' }}>
                    {notice.description}
                  </p>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontSize: '0.75rem', color: 'var(--text-light)' }}>
                    <span>Published by: {notice.publishedBy?.name}</span>
                    <span>{new Date(notice.createdAt).toLocaleDateString()}</span>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>

        {/* Right Column: Events & Enrollments */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
          
          {/* Upcoming Events */}
          <div>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.25rem' }}>
              <h2 style={{ fontSize: '1.25rem', fontWeight: 800 }}>Upcoming Events</h2>
              <Link to="/student/events" style={{ fontSize: '0.875rem', fontWeight: 600, color: 'var(--primary-color)', display: 'flex', alignItems: 'center' }}>
                View Events <ArrowRight size={14} />
              </Link>
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              {upcomingEvents?.length === 0 ? (
                <div className="card" style={{ textAlign: 'center', padding: '2rem', color: 'var(--text-muted)' }}>
                  No upcoming events listed.
                </div>
              ) : (
                upcomingEvents?.map((event) => (
                  <div key={event._id} className="card" style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
                    <div style={{
                      backgroundColor: 'var(--primary-light)',
                      color: 'var(--primary-color)',
                      padding: '0.75rem',
                      borderRadius: 'var(--radius-md)',
                      textAlign: 'center',
                      minWidth: '4.5rem'
                    }}>
                      <span style={{ display: 'block', fontSize: '0.75rem', fontWeight: 700, textTransform: 'uppercase' }}>
                        {new Date(event.eventDate).toLocaleDateString('en-US', { month: 'short' })}
                      </span>
                      <span style={{ display: 'block', fontSize: '1.25rem', fontWeight: 800 }}>
                        {new Date(event.eventDate).toLocaleDateString('en-US', { day: '2-digit' })}
                      </span>
                    </div>
                    <div style={{ flex: 1, minWidth: 0 }}>
                      <h4 style={{ fontSize: '0.95rem', fontWeight: 700, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                        {event.title}
                      </h4>
                      <p style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>
                        📍 {event.venue} • {event.club?.name || 'College Main'}
                      </p>
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>

          {/* Recent Club Registrations */}
          <div>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.25rem' }}>
              <h2 style={{ fontSize: '1.25rem', fontWeight: 800 }}>My Enrollments</h2>
              <Link to="/student/enrollments" style={{ fontSize: '0.875rem', fontWeight: 600, color: 'var(--primary-color)', display: 'flex', alignItems: 'center' }}>
                Track Status <ArrowRight size={14} />
              </Link>
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              {myRecentEnrollments?.length === 0 ? (
                <div className="card" style={{ textAlign: 'center', padding: '2rem', color: 'var(--text-muted)' }}>
                  You have not applied to any clubs yet.{' '}
                  <Link to="/student/clubs" style={{ color: 'var(--primary-color)', fontWeight: 600 }}>
                    Browse Directory
                  </Link>
                </div>
              ) : (
                myRecentEnrollments?.map((enrollment) => (
                  <div key={enrollment._id} className="card" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <div>
                      <h4 style={{ fontSize: '0.95rem', fontWeight: 700 }}>{enrollment.club?.name}</h4>
                      <p style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>
                        Applied on: {new Date(enrollment.createdAt).toLocaleDateString()}
                      </p>
                    </div>
                    <div>
                      <span className={`badge badge-${enrollment.status}`}>
                        {enrollment.status}
                      </span>
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>

        </div>
      </div>
    </div>
  );
};

export default Dashboard;
