import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { api } from '../../utils/api';
import { 
  Users, 
  School, 
  FileText, 
  CalendarDays, 
  Landmark, 
  UserCheck, 
  ArrowRight,
  TrendingUp,
  Inbox
} from 'lucide-react';

const Dashboard = () => {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [actionLoading, setActionLoading] = useState(false);

  const fetchSummary = async () => {
    try {
      const res = await api.get('/dashboard/admin-summary');
      if (res.success) {
        setData(res.data);
      }
    } catch (err) {
      setError(err.message || 'Failed to load management overview statistics');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchSummary();
  }, []);

  const handleQuickApprove = async (id) => {
    if (!window.confirm('Are you sure you want to approve this enrollment?')) return;
    setActionLoading(true);
    try {
      const res = await api.put(`/enrollments/${id}/approve`, { adminRemark: 'Quick Approved via Dashboard' });
      if (res.success) {
        fetchSummary();
      }
    } catch (err) {
      alert(err.message || 'Failed to approve enrollment');
    } finally {
      setActionLoading(false);
    }
  };

  const handleQuickReject = async (id) => {
    const remark = window.prompt('Enter rejection remark:');
    if (remark === null) return; // cancel
    setActionLoading(true);
    try {
      const res = await api.put(`/enrollments/${id}/reject`, { adminRemark: remark || 'Rejected via Dashboard' });
      if (res.success) {
        fetchSummary();
      }
    } catch (err) {
      alert(err.message || 'Failed to reject enrollment');
    } finally {
      setActionLoading(false);
    }
  };

  if (loading) return <div style={{ textAlign: 'center', padding: '3rem' }}>Loading Overview...</div>;
  if (error) return <div className="alert alert-danger">{error}</div>;

  const { counts, recentEnrollments, recentStudents } = data || {};

  return (
    <div>
      <div style={{ marginBottom: '2rem' }}>
        <h1 style={{ fontSize: '1.75rem', fontWeight: 800, color: 'var(--primary-color)' }}>
          Administration Dashboard
        </h1>
        <p style={{ color: 'var(--text-muted)' }}>
          System status, resource tallies, and pending student workflows.
        </p>
      </div>

      {/* Grid of Tally Cards */}
      <div className="grid-4" style={{ marginBottom: '2.5rem' }}>
        
        <div className="card" style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
          <div style={{ padding: '0.75rem', borderRadius: 'var(--radius-md)', backgroundColor: 'var(--primary-light)' }}>
            <Users size={24} color="var(--primary-color)" />
          </div>
          <div>
            <p style={{ fontSize: '0.75rem', color: 'var(--text-muted)', fontWeight: 600, textTransform: 'uppercase' }}>Students</p>
            <h3 style={{ fontSize: '1.5rem', fontWeight: 800 }}>{counts?.students || 0}</h3>
          </div>
        </div>

        <div className="card" style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
          <div style={{ padding: '0.75rem', borderRadius: 'var(--radius-md)', backgroundColor: 'var(--primary-light)' }}>
            <School size={24} color="var(--primary-color)" />
          </div>
          <div>
            <p style={{ fontSize: '0.75rem', color: 'var(--text-muted)', fontWeight: 600, textTransform: 'uppercase' }}>Clubs</p>
            <h3 style={{ fontSize: '1.5rem', fontWeight: 800 }}>{counts?.clubs || 0}</h3>
          </div>
        </div>

        <div className="card" style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
          <div style={{ padding: '0.75rem', borderRadius: 'var(--radius-md)', backgroundColor: 'var(--warning-light)' }}>
            <Inbox size={24} color="var(--warning-color)" />
          </div>
          <div>
            <p style={{ fontSize: '0.75rem', color: 'var(--text-muted)', fontWeight: 600, textTransform: 'uppercase' }}>Pending</p>
            <h3 style={{ fontSize: '1.5rem', fontWeight: 800 }}>{counts?.pendingEnrollments || 0}</h3>
          </div>
        </div>

        <div className="card" style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
          <div style={{ padding: '0.75rem', borderRadius: 'var(--radius-md)', backgroundColor: 'var(--success-light)' }}>
            <UserCheck size={24} color="var(--success-color)" />
          </div>
          <div>
            <p style={{ fontSize: '0.75rem', color: 'var(--text-muted)', fontWeight: 600, textTransform: 'uppercase' }}>Enrolled</p>
            <h3 style={{ fontSize: '1.5rem', fontWeight: 800 }}>{counts?.approvedEnrollments || 0}</h3>
          </div>
        </div>

      </div>

      {/* Minor Tallies */}
      <div className="grid-3" style={{ marginBottom: '3rem' }}>
        <div className="card" style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', padding: '1rem 1.5rem' }}>
          <FileText size={18} color="var(--primary-color)" />
          <span style={{ fontSize: '0.875rem' }}>Announcements: <strong>{counts?.notices || 0}</strong></span>
        </div>
        <div className="card" style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', padding: '1rem 1.5rem' }}>
          <CalendarDays size={18} color="var(--primary-color)" />
          <span style={{ fontSize: '0.875rem' }}>Campus Events: <strong>{counts?.events || 0}</strong></span>
        </div>
        <div className="card" style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', padding: '1rem 1.5rem' }}>
          <Landmark size={18} color="var(--primary-color)" />
          <span style={{ fontSize: '0.875rem' }}>Facilities Listed: <strong>{counts?.facilities || 0}</strong></span>
        </div>
      </div>

      {/* Action lists */}
      <div className="grid-2" style={{ gridTemplateColumns: '2fr 1fr', gap: '2rem', alignItems: 'start' }}>
        
        {/* Pending enrollments requests */}
        <div>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.25rem' }}>
            <h2 style={{ fontSize: '1.25rem', fontWeight: 800 }}>Pending Enrollment Requests</h2>
            <Link to="/admin/enrollments" style={{ fontSize: '0.875rem', fontWeight: 600, color: 'var(--primary-color)', display: 'flex', alignItems: 'center' }}>
              Full Manager <ArrowRight size={14} />
            </Link>
          </div>

          {recentEnrollments?.filter(e => e.status === 'pending').length === 0 ? (
            <div className="card" style={{ textAlign: 'center', padding: '3rem', color: 'var(--text-muted)' }}>
              No pending student enrollment requests!
            </div>
          ) : (
            <div className="table-container">
              <table>
                <thead>
                  <tr>
                    <th>Student Name</th>
                    <th>Club</th>
                    <th>Date</th>
                    <th>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {recentEnrollments?.filter(e => e.status === 'pending').map((enrollment) => (
                    <tr key={enrollment._id}>
                      <td>
                        <div style={{ fontWeight: 700 }}>{enrollment.student?.name}</div>
                        <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>
                          {enrollment.student?.rollNumber} • {enrollment.student?.department.split(' ')[0]}
                        </div>
                      </td>
                      <td>{enrollment.club?.name}</td>
                      <td>{new Date(enrollment.createdAt).toLocaleDateString()}</td>
                      <td>
                        <div style={{ display: 'flex', gap: '0.5rem' }}>
                          <button 
                            onClick={() => handleQuickApprove(enrollment._id)} 
                            className="btn btn-primary btn-sm"
                            style={{ padding: '0.25rem 0.5rem', fontSize: '0.7rem' }}
                            disabled={actionLoading}
                          >
                            Approve
                          </button>
                          <button 
                            onClick={() => handleQuickReject(enrollment._id)} 
                            className="btn btn-danger btn-sm"
                            style={{ padding: '0.25rem 0.5rem', fontSize: '0.7rem' }}
                            disabled={actionLoading}
                          >
                            Reject
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>

        {/* Recent student registrations list */}
        <div>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.25rem' }}>
            <h2 style={{ fontSize: '1.25rem', fontWeight: 800 }}>Recent Sign-ups</h2>
            <Link to="/admin/users" style={{ fontSize: '0.875rem', fontWeight: 600, color: 'var(--primary-color)', display: 'flex', alignItems: 'center' }}>
              All Users <ArrowRight size={14} />
            </Link>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            {recentStudents?.length === 0 ? (
              <div className="card" style={{ textAlign: 'center', padding: '2rem', color: 'var(--text-muted)' }}>
                No students registered yet.
              </div>
            ) : (
              recentStudents?.map((stud) => (
                <div key={stud._id} className="card" style={{ display: 'flex', gap: '1rem', alignItems: 'center', padding: '1rem' }}>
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
                    {stud.name[0]}
                  </div>
                  <div style={{ flex: 1, minWidth: 0 }}>
                    <h4 style={{ fontSize: '0.875rem', fontWeight: 700, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                      {stud.name}
                    </h4>
                    <p style={{ fontSize: '0.75rem', color: 'var(--text-muted)', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                      {stud.rollNumber || 'No Roll'} • {stud.department.split(' ')[0]}
                    </p>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>

      </div>
    </div>
  );
};

export default Dashboard;
