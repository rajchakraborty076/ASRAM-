import React, { useEffect, useState } from 'react';
import { api } from '../../utils/api';
import { BarChart3, PieChart, Users, CheckCircle, School, Calendar, ArrowUpRight } from 'lucide-react';

const Reports = () => {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const res = await api.get('/dashboard/admin-summary');
        if (res.success) {
          setData(res.data);
        }
      } catch (err) {
        setError(err.message || 'Failed to fetch statistical reports');
      } finally {
        setLoading(false);
      }
    };
    fetchStats();
  }, []);

  if (loading) return <div style={{ textAlign: 'center', padding: '3rem' }}>Generating System Reports...</div>;
  if (error) return <div className="alert alert-danger">{error}</div>;

  const { counts, recentEnrollments } = data || {};
  const totalEnrollments = (counts?.pendingEnrollments || 0) + (counts?.approvedEnrollments || 0);
  const approvalRate = totalEnrollments > 0 ? ((counts?.approvedEnrollments / totalEnrollments) * 100).toFixed(1) : 0;

  return (
    <div>
      <div style={{ marginBottom: '2rem' }}>
        <h1 style={{ fontSize: '1.75rem', fontWeight: 800, color: 'var(--primary-color)' }}>
          System Reports & Analytics
        </h1>
        <p style={{ color: 'var(--text-muted)' }}>
          Detailed view of resource usage, database records, and active ratios.
        </p>
      </div>

      {/* Grid statistics summary */}
      <div className="grid-3" style={{ marginBottom: '3rem' }}>
        
        <div className="card" style={{ display: 'flex', flexDirection: 'column', justify: 'space-between', height: '180px', borderLeft: '6px solid var(--primary-color)' }}>
          <div>
            <h4 style={{ fontSize: '0.875rem', color: 'var(--text-muted)', fontWeight: 600, textTransform: 'uppercase' }}>
              Approval Ratio
            </h4>
            <p style={{ fontSize: '0.75rem', color: 'var(--text-light)', marginTop: '0.25rem' }}>Ratio of approved vs total club applications</p>
          </div>
          <div style={{ display: 'flex', alignItems: 'flex-end', justifyContent: 'space-between' }}>
            <h2 style={{ fontSize: '2.5rem', fontWeight: 800, color: 'var(--primary-color)' }}>{approvalRate}%</h2>
            <CheckCircle size={32} color="var(--success-color)" style={{ opacity: 0.8 }} />
          </div>
        </div>

        <div className="card" style={{ display: 'flex', flexDirection: 'column', justify: 'space-between', height: '180px', borderLeft: '6px solid var(--secondary-color)' }}>
          <div>
            <h4 style={{ fontSize: '0.875rem', color: 'var(--text-muted)', fontWeight: 600, textTransform: 'uppercase' }}>
              Student Sign-ups
            </h4>
            <p style={{ fontSize: '0.75rem', color: 'var(--text-light)', marginTop: '0.25rem' }}>Active registered student profiles</p>
          </div>
          <div style={{ display: 'flex', alignItems: 'flex-end', justifyContent: 'space-between' }}>
            <h2 style={{ fontSize: '2.5rem', fontWeight: 800, color: 'var(--text-main)' }}>{counts?.students || 0}</h2>
            <Users size={32} color="var(--secondary-color)" style={{ opacity: 0.8 }} />
          </div>
        </div>

        <div className="card" style={{ display: 'flex', flexDirection: 'column', justify: 'space-between', height: '180px', borderLeft: '6px solid var(--success-color)' }}>
          <div>
            <h4 style={{ fontSize: '0.875rem', color: 'var(--text-muted)', fontWeight: 600, textTransform: 'uppercase' }}>
              Active Club Ratio
            </h4>
            <p style={{ fontSize: '0.75rem', color: 'var(--text-light)', marginTop: '0.25rem' }}>Organized student bodies registered</p>
          </div>
          <div style={{ display: 'flex', alignItems: 'flex-end', justifyContent: 'space-between' }}>
            <h2 style={{ fontSize: '2.5rem', fontWeight: 800, color: 'var(--success-color)' }}>{counts?.clubs || 0}</h2>
            <School size={32} color="var(--success-color)" style={{ opacity: 0.8 }} />
          </div>
        </div>

      </div>

      {/* Numerical Data breakdown */}
      <div className="grid-2" style={{ alignItems: 'start', gap: '2rem' }}>
        
        {/* Resource Tallies */}
        <div className="card" style={{ padding: '2rem' }}>
          <h3 style={{ fontSize: '1.25rem', fontWeight: 800, marginBottom: '1.5rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <BarChart3 size={20} color="var(--primary-color)" /> Database Entities Breakdown
          </h3>
          
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', paddingBottom: '0.5rem', borderBottom: '1px solid var(--border-color)' }}>
              <span>Registered Students:</span>
              <strong>{counts?.students || 0}</strong>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', paddingBottom: '0.5rem', borderBottom: '1px solid var(--border-color)' }}>
              <span>Faculty Accounts:</span>
              <strong>{counts?.faculty || 0}</strong>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', paddingBottom: '0.5rem', borderBottom: '1px solid var(--border-color)' }}>
              <span>Active Clubs:</span>
              <strong>{counts?.clubs || 0}</strong>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', paddingBottom: '0.5rem', borderBottom: '1px solid var(--border-color)' }}>
              <span>Notices Published:</span>
              <strong>{counts?.notices || 0}</strong>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', paddingBottom: '0.5rem', borderBottom: '1px solid var(--border-color)' }}>
              <span>Campus Facilities:</span>
              <strong>{counts?.facilities || 0}</strong>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', paddingBottom: '0.5rem', borderBottom: '1px solid var(--border-color)' }}>
              <span>Scheduled Events:</span>
              <strong>{counts?.events || 0}</strong>
            </div>
          </div>
        </div>

        {/* Club enrollments breakdown status */}
        <div className="card" style={{ padding: '2rem' }}>
          <h3 style={{ fontSize: '1.25rem', fontWeight: 800, marginBottom: '1.5rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <PieChart size={20} color="var(--primary-color)" /> Membership Application Summary
          </h3>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', paddingBottom: '0.5rem', borderBottom: '1px solid var(--border-color)' }}>
              <span>Pending Reviews:</span>
              <span className="badge badge-pending">{counts?.pendingEnrollments || 0}</span>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', paddingBottom: '0.5rem', borderBottom: '1px solid var(--border-color)' }}>
              <span>Approved memberships:</span>
              <span className="badge badge-approved">{counts?.approvedEnrollments || 0}</span>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', paddingBottom: '0.5rem', borderBottom: '1px solid var(--border-color)' }}>
              <span>Total Applications Filed:</span>
              <strong>{totalEnrollments}</strong>
            </div>
          </div>

          <div style={{
            marginTop: '2rem',
            padding: '1rem',
            backgroundColor: 'var(--primary-light)',
            borderRadius: 'var(--radius-md)',
            color: 'var(--primary-color)',
            fontSize: '0.8125rem',
            textAlign: 'center',
            fontWeight: 600
          }}>
            ASRAM COLLEGE information website analytics are refreshed automatically on page reload.
          </div>
        </div>

      </div>
    </div>
  );
};

export default Reports;
