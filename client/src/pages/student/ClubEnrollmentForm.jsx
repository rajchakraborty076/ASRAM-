import React, { useEffect, useState } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { api } from '../../utils/api';
import { School, ClipboardPen, ArrowLeft, Send } from 'lucide-react';

const ClubEnrollmentForm = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [club, setClub] = useState(null);
  const [reason, setReason] = useState('');
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  useEffect(() => {
    const fetchClub = async () => {
      try {
        const res = await api.get(`/clubs/${id}`);
        if (res.success) {
          setClub(res.data);
        }
      } catch (err) {
        setErrorMsg(err.message || 'Failed to load club details');
      } finally {
        setLoading(false);
      }
    };
    fetchClub();
  }, [id]);

  const onSubmit = async (e) => {
    e.preventDefault();
    setErrorMsg('');

    if (reason.trim().length < 20) {
      setErrorMsg('Please write a detailed statement (minimum 20 characters) explaining your interest.');
      return;
    }

    setSubmitting(true);
    try {
      const res = await api.post('/enrollments', {
        club: id,
        reason: reason.trim(),
      });
      if (res.success) {
        navigate('/student/enrollments');
      }
    } catch (err) {
      setErrorMsg(err.message || 'Failed to submit enrollment request.');
    } finally {
      setSubmitting(false);
    }
  };

  if (loading) return <div style={{ textAlign: 'center', padding: '3rem' }}>Loading form information...</div>;
  if (!club) return <div className="card">Club not found.</div>;

  return (
    <div style={{ maxWidth: '640px', margin: '0 auto' }}>
      {/* Back button */}
      <Link to={`/student/clubs/${id}`} style={{ display: 'inline-flex', alignItems: 'center', gap: '0.25rem', fontSize: '0.875rem', fontWeight: 600, color: 'var(--text-muted)', marginBottom: '1.5rem' }}>
        <ArrowLeft size={16} /> Back to Club
      </Link>

      <div className="card" style={{ padding: '2.5rem' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '1.5rem', borderBottom: '1px solid var(--border-color)', paddingBottom: '1rem' }}>
          <ClipboardPen size={32} color="var(--primary-color)" />
          <div>
            <h2 style={{ fontSize: '1.5rem', fontWeight: 800 }}>Club Enrollment Application</h2>
            <p style={{ fontSize: '0.875rem', color: 'var(--text-muted)' }}>Applying to join: <strong>{club.name}</strong></p>
          </div>
        </div>

        {errorMsg && (
          <div className="alert alert-danger" style={{ marginBottom: '1.5rem' }}>
            {errorMsg}
          </div>
        )}

        <div style={{ backgroundColor: 'var(--primary-light)', padding: '1rem', borderRadius: 'var(--radius-md)', fontSize: '0.875rem', color: 'var(--primary-color)', marginBottom: '2rem', lineHeight: 1.5 }}>
          <strong>Note:</strong> All applications are reviewed by the faculty coordinator. You will receive an status update (Approved/Rejected) in your dashboard once reviewed.
        </div>

        <form onSubmit={onSubmit}>
          <div className="form-group">
            <label htmlFor="reason" style={{ fontWeight: 600 }}>
              Why do you want to join this club? *
            </label>
            <p style={{ fontSize: '0.75rem', color: 'var(--text-muted)', marginBottom: '0.5rem' }}>
              Describe your interests, relevant experience, or how you wish to contribute to the club.
            </p>
            <textarea
              id="reason"
              rows={6}
              className="form-control"
              value={reason}
              onChange={(e) => setReason(e.target.value)}
              placeholder="I am passionate about learning software development..."
              style={{ resize: 'vertical', fontFamily: 'var(--font-body)', fontSize: '0.875rem' }}
              required
            />
          </div>

          <div style={{ display: 'flex', gap: '1rem', justifyContent: 'flex-end', marginTop: '2rem' }}>
            <Link to={`/student/clubs/${id}`} className="btn btn-secondary">
              Cancel
            </Link>
            <button type="submit" className="btn btn-primary" disabled={submitting}>
              {submitting ? 'Submitting Application...' : (
                <>
                  <Send size={16} /> Submit Application
                </>
              )}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default ClubEnrollmentForm;
