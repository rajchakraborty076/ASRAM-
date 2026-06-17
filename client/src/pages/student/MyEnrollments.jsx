import React, { useEffect, useState } from 'react';
import { api } from '../../utils/api';
import { UserCheck, HelpCircle, Calendar, MessageSquareQuote } from 'lucide-react';

const MyEnrollments = () => {
  const [enrollments, setEnrollments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchEnrollments = async () => {
      try {
        const res = await api.get('/enrollments/my');
        if (res.success) {
          setEnrollments(res.data);
        }
      } catch (err) {
        setError(err.message || 'Failed to fetch enrollments list');
      } finally {
        setLoading(false);
      }
    };
    fetchEnrollments();
  }, []);

  return (
    <div>
      {/* Header */}
      <div style={{ marginBottom: '2rem' }}>
        <h1 style={{ fontSize: '1.75rem', fontWeight: 800, color: 'var(--primary-color)' }}>
          My Club Enrollments
        </h1>
        <p style={{ color: 'var(--text-muted)' }}>
          Track the validation progress of your club applications.
        </p>
      </div>

      {loading ? (
        <div style={{ textAlign: 'center', padding: '3rem', color: 'var(--text-muted)' }}>
          Loading your club applications...
        </div>
      ) : error ? (
        <div className="alert alert-danger">{error}</div>
      ) : enrollments.length === 0 ? (
        <div className="card" style={{ textAlign: 'center', padding: '4rem', color: 'var(--text-muted)' }}>
          <UserCheck size={48} color="var(--text-light)" style={{ margin: '0 auto 1rem auto' }} />
          <h3 style={{ fontSize: '1.25rem', fontWeight: 700, marginBottom: '0.5rem' }}>No Applications Filed</h3>
          <p style={{ marginBottom: '1.5rem' }}>You haven't submitted any club enrollment requests yet.</p>
        </div>
      ) : (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
          {enrollments.map((enrollment) => (
            <div key={enrollment._id} className="card" style={{ padding: '2rem' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: '1rem', marginBottom: '1.25rem' }}>
                <div>
                  <h3 style={{ fontSize: '1.25rem', fontWeight: 800, color: 'var(--primary-color)', marginBottom: '0.25rem' }}>
                    {enrollment.club?.name || 'Club'}
                  </h3>
                  <p style={{ fontSize: '0.8125rem', color: 'var(--text-muted)' }}>
                    Category: <strong>{enrollment.club?.category}</strong> • Coordinator: <strong>{enrollment.club?.coordinatorName}</strong>
                  </p>
                </div>
                <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-end', gap: '0.5rem' }}>
                  <span className={`badge badge-${enrollment.status}`} style={{ padding: '0.4rem 1rem', fontSize: '0.8125rem' }}>
                    {enrollment.status}
                  </span>
                  <span style={{ fontSize: '0.75rem', color: 'var(--text-light)', display: 'flex', alignItems: 'center', gap: '0.25rem' }}>
                    <Calendar size={12} /> Applied: {new Date(enrollment.createdAt).toLocaleDateString()}
                  </span>
                </div>
              </div>

              {/* Reason Statement */}
              <div style={{
                backgroundColor: 'var(--bg-color)',
                padding: '1rem 1.25rem',
                borderRadius: 'var(--radius-md)',
                borderLeft: '3px solid var(--text-light)',
                marginBottom: '1rem',
                fontSize: '0.875rem',
                lineHeight: 1.5
              }}>
                <span style={{ fontWeight: 600, color: 'var(--text-muted)', display: 'block', fontSize: '0.75rem', textTransform: 'uppercase', marginBottom: '0.25rem' }}>
                  Application Statement:
                </span>
                "{enrollment.reason}"
              </div>

              {/* Admin Remarks */}
              {enrollment.status !== 'pending' && (
                <div style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.5rem',
                  fontSize: '0.875rem',
                  paddingTop: '0.75rem',
                  borderTop: '1px solid var(--border-color)',
                  color: enrollment.status === 'approved' ? 'var(--success-color)' : 'var(--danger-color)'
                }}>
                  <MessageSquareQuote size={16} />
                  <span>
                    <strong>Review Remark:</strong> {enrollment.adminRemark || 'Reviewed by coordinator.'}
                  </span>
                </div>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default MyEnrollments;
