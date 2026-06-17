import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { api } from '../../utils/api';
import { School, User, Mail, Calendar, Compass, ArrowLeft, ArrowRight, CheckCircle2, Clock } from 'lucide-react';

const ClubDetails = () => {
  const { id } = useParams();
  const [club, setClub] = useState(null);
  const [enrollments, setEnrollments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchData = async () => {
      setLoading(true);
      try {
        const clubRes = await api.get(`/clubs/${id}`);
        if (clubRes.success) {
          setClub(clubRes.data);
        }

        const enrollmentRes = await api.get('/enrollments/my');
        if (enrollmentRes.success) {
          setEnrollments(enrollmentRes.data);
        }
      } catch (err) {
        setError(err.message || 'Failed to load club details');
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, [id]);

  if (loading) return <div style={{ textAlign: 'center', padding: '3rem' }}>Loading club profiles...</div>;
  if (error) return <div className="alert alert-danger">{error}</div>;
  if (!club) return <div className="card">Club not found.</div>;

  // Find if current student already applied
  const existingEnrollment = enrollments.find(
    (e) => e.club?._id === club._id && (e.status === 'pending' || e.status === 'approved' || e.status === 'rejected')
  );

  return (
    <div>
      {/* Back to list */}
      <Link to="/student/clubs" style={{ display: 'inline-flex', alignItems: 'center', gap: '0.25rem', fontSize: '0.875rem', fontWeight: 600, color: 'var(--text-muted)', marginBottom: '1.5rem' }}>
        <ArrowLeft size={16} /> Back to Directory
      </Link>

      <div className="grid-3" style={{ gridTemplateColumns: '2fr 1fr', gap: '2rem', alignItems: 'start' }}>
        
        {/* Left Column: Details */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
          
          <div className="card" style={{ padding: 0, overflow: 'hidden' }}>
            {/* Banner Image */}
            <div style={{ height: '300px', backgroundColor: 'var(--primary-color)', overflow: 'hidden', position: 'relative' }}>
              {club.image ? (
                <img src={club.image} alt={club.name} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
              ) : (
                <div style={{ width: '100%', height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#ffffff' }}>
                  <Compass size={64} />
                </div>
              )}
            </div>

            {/* Title & Desc */}
            <div style={{ padding: '2.5rem' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '1rem', marginBottom: '1.5rem' }}>
                <h1 style={{ fontSize: '2rem', fontWeight: 800, color: 'var(--primary-color)' }}>
                  {club.name}
                </h1>
                <span className="badge badge-info" style={{ padding: '0.5rem 1rem', fontSize: '0.875rem' }}>
                  {club.category} Category
                </span>
              </div>

              <h3 style={{ fontSize: '1.25rem', fontWeight: 700, marginBottom: '0.75rem', borderBottom: '1px solid var(--border-color)', paddingBottom: '0.5rem' }}>
                About the Club
              </h3>
              <p style={{ color: 'var(--text-main)', fontSize: '1rem', lineHeight: 1.6, whiteSpace: 'pre-wrap', marginBottom: '2rem' }}>
                {club.description}
              </p>
            </div>
          </div>
        </div>

        {/* Right Column: Enrollment Status & Contact info */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
          
          {/* Action Card */}
          <div className="card" style={{ padding: '2rem', border: '1px solid var(--primary-light)', backgroundColor: '#ffffff' }}>
            <h3 style={{ fontSize: '1.125rem', fontWeight: 800, marginBottom: '1rem', textAlign: 'center' }}>
              Membership Portal
            </h3>

            {existingEnrollment ? (
              <div style={{ textAlign: 'center', padding: '1rem', borderRadius: 'var(--radius-md)', backgroundColor: existingEnrollment.status === 'approved' ? 'var(--success-light)' : existingEnrollment.status === 'pending' ? 'var(--warning-light)' : 'var(--danger-light)' }}>
                {existingEnrollment.status === 'approved' ? (
                  <>
                    <CheckCircle2 size={32} color="var(--success-color)" style={{ margin: '0 auto 0.5rem auto' }} />
                    <h4 style={{ color: 'var(--success-color)', fontWeight: 700 }}>Officially Enrolled</h4>
                    <p style={{ fontSize: '0.75rem', color: 'var(--text-muted)', marginTop: '0.25rem' }}>Welcome to the team!</p>
                  </>
                ) : existingEnrollment.status === 'pending' ? (
                  <>
                    <Clock size={32} color="var(--warning-color)" style={{ margin: '0 auto 0.5rem auto' }} />
                    <h4 style={{ color: 'var(--warning-color)', fontWeight: 700 }}>Application Pending</h4>
                    <p style={{ fontSize: '0.75rem', color: 'var(--text-muted)', marginTop: '0.25rem' }}>Faculty is reviewing your request.</p>
                  </>
                ) : (
                  <>
                    <Clock size={32} color="var(--danger-color)" style={{ margin: '0 auto 0.5rem auto' }} />
                    <h4 style={{ color: 'var(--danger-color)', fontWeight: 700 }}>Application Rejected</h4>
                    <p style={{ fontSize: '0.75rem', color: 'var(--text-muted)', marginTop: '0.25rem' }}>
                      Remark: {existingEnrollment.adminRemark || 'No details provided.'}
                    </p>
                  </>
                )}
              </div>
            ) : (
              <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                <p style={{ fontSize: '0.875rem', color: 'var(--text-muted)', textAlign: 'center' }}>
                  You are not currently enrolled in this club. Click below to submit an enrollment application.
                </p>
                <Link to={`/student/clubs/${club._id}/enroll`} className="btn btn-primary btn-full">
                  Apply to Join <ArrowRight size={16} />
                </Link>
              </div>
            )}
          </div>

          {/* Coordinator Information */}
          <div className="card" style={{ padding: '1.5rem' }}>
            <h4 style={{ fontSize: '1rem', fontWeight: 800, marginBottom: '1rem' }}>Club Coordinator</h4>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem', fontSize: '0.875rem' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                <User size={16} color="var(--text-muted)" />
                <span>{club.coordinatorName}</span>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                <Mail size={16} color="var(--text-muted)" />
                <a href={`mailto:${club.coordinatorEmail}`} style={{ color: 'var(--primary-color)', textDecoration: 'underline' }}>
                  {club.coordinatorEmail}
                </a>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                <Calendar size={16} color="var(--text-muted)" />
                <span>{club.meetingSchedule}</span>
              </div>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
};

export default ClubDetails;
