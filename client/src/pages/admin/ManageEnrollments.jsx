import React, { useEffect, useState } from 'react';
import { api } from '../../utils/api';
import { UserCheck, CheckCircle2, XCircle, Clock, Search, HelpCircle } from 'lucide-react';

const ManageEnrollments = () => {
  const [enrollments, setEnrollments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  
  // Filters
  const [statusFilter, setStatusFilter] = useState('');
  const [selectedEnrollment, setSelectedEnrollment] = useState(null);
  const [remark, setRemark] = useState('');
  const [actionType, setActionType] = useState(''); // 'approve' or 'reject'
  const [actionLoading, setActionLoading] = useState(false);

  const fetchEnrollments = async () => {
    setLoading(true);
    try {
      let url = '/enrollments';
      if (statusFilter) {
        url += `?status=${statusFilter}`;
      }
      const res = await api.get(url);
      if (res.success) {
        setEnrollments(res.data);
      }
    } catch (err) {
      setError(err.message || 'Failed to fetch enrollments');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchEnrollments();
  }, [statusFilter]);

  const openActionModal = (enrollment, type) => {
    setSelectedEnrollment(enrollment);
    setActionType(type);
    setRemark(type === 'approve' ? 'Approved' : 'Rejected');
  };

  const closeActionModal = () => {
    setSelectedEnrollment(null);
    setActionType('');
    setRemark('');
  };

  const handleActionSubmit = async (e) => {
    e.preventDefault();
    if (!selectedEnrollment) return;

    setActionLoading(true);
    try {
      const url = `/enrollments/${selectedEnrollment._id}/${actionType}`;
      const res = await api.put(url, { adminRemark: remark });
      
      if (res.success) {
        // Update local state list
        setEnrollments(enrollments.map((env) => 
          env._id === selectedEnrollment._id 
            ? { ...env, status: actionType === 'approve' ? 'approved' : 'rejected', adminRemark: remark } 
            : env
        ));
        closeActionModal();
      }
    } catch (err) {
      alert(err.message || 'Action failed.');
    } finally {
      setActionLoading(false);
    }
  };

  return (
    <div>
      <div style={{ marginBottom: '2rem' }}>
        <h1 style={{ fontSize: '1.75rem', fontWeight: 800, color: 'var(--primary-color)' }}>
          Club Enrollments Manager
        </h1>
        <p style={{ color: 'var(--text-muted)' }}>
          Review student applications, read joining reasons, and approve or reject memberships.
        </p>
      </div>

      {/* Filter Options */}
      <div className="card" style={{ padding: '1rem', marginBottom: '2rem', display: 'flex', gap: '0.5rem', alignItems: 'center' }}>
        <span style={{ fontSize: '0.875rem', fontWeight: 600, marginRight: '1rem', color: 'var(--text-muted)' }}>
          Filter Status:
        </span>
        <button 
          onClick={() => setStatusFilter('')} 
          className={`btn btn-sm ${statusFilter === '' ? 'btn-primary' : 'btn-secondary'}`}
        >
          All Applications
        </button>
        <button 
          onClick={() => setStatusFilter('pending')} 
          className={`btn btn-sm ${statusFilter === 'pending' ? 'btn-primary' : 'btn-secondary'}`}
        >
          Pending
        </button>
        <button 
          onClick={() => setStatusFilter('approved')} 
          className={`btn btn-sm ${statusFilter === 'approved' ? 'btn-primary' : 'btn-secondary'}`}
        >
          Approved
        </button>
        <button 
          onClick={() => setStatusFilter('rejected')} 
          className={`btn btn-sm ${statusFilter === 'rejected' ? 'btn-primary' : 'btn-secondary'}`}
        >
          Rejected
        </button>
      </div>

      {/* Enrollment requests list */}
      {loading ? (
        <div style={{ textAlign: 'center', padding: '3rem', color: 'var(--text-muted)' }}>
          Loading club enrollments...
        </div>
      ) : error ? (
        <div className="alert alert-danger">{error}</div>
      ) : enrollments.length === 0 ? (
        <div className="card" style={{ textAlign: 'center', padding: '4rem', color: 'var(--text-muted)' }}>
          <UserCheck size={48} color="var(--text-light)" style={{ margin: '0 auto 1rem auto' }} />
          <h3 style={{ fontSize: '1.25rem', fontWeight: 700, marginBottom: '0.5rem' }}>No Requests Logged</h3>
          <p>No club enrollment requests fit the status criteria.</p>
        </div>
      ) : (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
          {enrollments.map((env) => (
            <div key={env._id} className="card" style={{ padding: '2rem' }}>
              
              {/* Header */}
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: '1rem', marginBottom: '1.25rem' }}>
                <div>
                  <h3 style={{ fontSize: '1.125rem', fontWeight: 800, color: 'var(--primary-color)' }}>
                    Applying for: {env.club?.name || 'Club'}
                  </h3>
                  <p style={{ fontSize: '0.875rem', color: 'var(--text-muted)', marginTop: '0.25rem' }}>
                    Student: <strong>{env.student?.name}</strong> • Roll No: <strong>{env.student?.rollNumber || 'N/A'}</strong> • Dept: <strong>{env.student?.department || 'General'}</strong>
                  </p>
                </div>

                <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-end', gap: '0.5rem' }}>
                  <span className={`badge badge-${env.status}`} style={{ padding: '0.4rem 1rem', fontSize: '0.8125rem' }}>
                    {env.status}
                  </span>
                  <span style={{ fontSize: '0.75rem', color: 'var(--text-light)' }}>
                    Received: {new Date(env.createdAt).toLocaleDateString()}
                  </span>
                </div>
              </div>

              {/* Joining Statement */}
              <div style={{
                backgroundColor: 'var(--bg-color)',
                padding: '1rem 1.25rem',
                borderRadius: 'var(--radius-md)',
                fontSize: '0.875rem',
                lineHeight: 1.5,
                borderLeft: '3px solid var(--primary-color)',
                marginBottom: '1.25rem'
              }}>
                <span style={{ display: 'block', fontSize: '0.75rem', fontWeight: 700, color: 'var(--text-muted)', textTransform: 'uppercase', marginBottom: '0.25rem' }}>
                  Enrollment Statement:
                </span>
                "{env.reason}"
              </div>

              {/* Actions Footer */}
              {env.status === 'pending' ? (
                <div style={{ display: 'flex', gap: '1rem', justifyContent: 'flex-end', borderTop: '1px solid var(--border-color)', paddingTop: '1.25rem' }}>
                  <button 
                    onClick={() => openActionModal(env, 'reject')}
                    className="btn btn-secondary"
                  >
                    <XCircle size={16} /> Reject Application
                  </button>
                  <button 
                    onClick={() => openActionModal(env, 'approve')}
                    className="btn btn-primary"
                  >
                    <CheckCircle2 size={16} /> Approve Application
                  </button>
                </div>
              ) : (
                <div style={{ borderTop: '1px solid var(--border-color)', paddingTop: '0.75rem', fontSize: '0.875rem', color: 'var(--text-muted)' }}>
                  <strong>Review Remark:</strong> {env.adminRemark || 'Processed.'}
                </div>
              )}

            </div>
          ))}
        </div>
      )}

      {/* Review Modal Dialog */}
      {selectedEnrollment && (
        <div style={{
          position: 'fixed',
          top: 0,
          left: 0,
          width: '100%',
          height: '100%',
          backgroundColor: 'rgba(15, 23, 42, 0.6)',
          backdropFilter: 'blur(4px)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          zIndex: 1000
        }}>
          <div className="card" style={{ width: '100%', maxWidth: '480px', padding: '2rem', animation: 'scaleUp 0.15s ease' }}>
            <h3 style={{ fontSize: '1.25rem', fontWeight: 800, marginBottom: '0.5rem' }}>
              Confirm {actionType === 'approve' ? 'Approval' : 'Rejection'}
            </h3>
            <p style={{ fontSize: '0.875rem', color: 'var(--text-muted)', marginBottom: '1.5rem' }}>
              For student: <strong>{selectedEnrollment.student?.name}</strong>
            </p>

            <form onSubmit={handleActionSubmit}>
              <div className="form-group">
                <label htmlFor="remark">Coordinator Review Remark / Comments</label>
                <textarea
                  id="remark"
                  className="form-control"
                  rows={4}
                  value={remark}
                  onChange={(e) => setRemark(e.target.value)}
                  placeholder={actionType === 'approve' ? 'Welcome to the club!' : 'Provide rejection reason...'}
                  required
                />
              </div>

              <div style={{ display: 'flex', gap: '1rem', justifyContent: 'flex-end', marginTop: '2rem' }}>
                <button type="button" onClick={closeActionModal} className="btn btn-secondary" disabled={actionLoading}>
                  Cancel
                </button>
                <button 
                  type="submit" 
                  className={`btn ${actionType === 'approve' ? 'btn-primary' : 'btn-danger'}`}
                  disabled={actionLoading}
                >
                  Confirm Action
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

    </div>
  );
};

export default ManageEnrollments;
