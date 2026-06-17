import React, { useEffect, useState } from 'react';
import { api } from '../../utils/api';
import { ShieldCheck, History, Calendar, HelpCircle } from 'lucide-react';

const ManageLogs = () => {
  const [logs, setLogs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchLogs = async () => {
      try {
        const res = await api.get('/users/audit-logs');
        if (res.success) {
          setLogs(res.data);
        }
      } catch (err) {
        setError(err.message || 'Failed to load login audit logs');
      } finally {
        setLoading(false);
      }
    };
    fetchLogs();
  }, []);

  return (
    <div>
      <div style={{ marginBottom: '2rem' }}>
        <h1 style={{ fontSize: '1.75rem', fontWeight: 800, color: 'var(--primary-color)' }}>
          User Login Audit Logs
        </h1>
        <p style={{ color: 'var(--text-muted)' }}>
          Security log book documenting user registration entries, credentials checks, and authorization results.
        </p>
      </div>

      {loading ? (
        <div style={{ textAlign: 'center', padding: '3rem', color: 'var(--text-muted)' }}>
          Loading log history...
        </div>
      ) : error ? (
        <div className="alert alert-danger">{error}</div>
      ) : logs.length === 0 ? (
        <div className="card" style={{ textAlign: 'center', padding: '4rem', color: 'var(--text-muted)' }}>
          <History size={48} color="var(--text-light)" style={{ margin: '0 auto 1rem auto' }} />
          <h3 style={{ fontSize: '1.25rem', fontWeight: 700, marginBottom: '0.5rem' }}>No Audit Logs Found</h3>
          <p>No login events have been captured yet.</p>
        </div>
      ) : (
        <div className="table-container">
          <table>
            <thead>
              <tr>
                <th>Timestamp</th>
                <th>Attempted Email</th>
                <th>Resolved Account</th>
                <th>Role</th>
                <th>IP Address</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              {logs.map((log) => (
                <tr key={log._id}>
                  <td>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.875rem' }}>
                      <Calendar size={14} color="var(--text-light)" />
                      <div>
                        <div>{new Date(log.loginTime).toLocaleDateString()}</div>
                        <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>
                          {new Date(log.loginTime).toLocaleTimeString()}
                        </div>
                      </div>
                    </div>
                  </td>
                  <td style={{ fontWeight: 600 }}>{log.email}</td>
                  <td>
                    {log.user ? (
                      <span style={{ fontWeight: 700, color: 'var(--navy-dark)' }}>{log.user.name}</span>
                    ) : (
                      <span style={{ fontStyle: 'italic', color: 'var(--text-muted)' }}>Unregistered / Unknown</span>
                    )}
                  </td>
                  <td>
                    {log.user ? (
                      <span className="badge badge-info" style={{ fontSize: '0.65rem' }}>{log.user.role}</span>
                    ) : (
                      <span style={{ color: 'var(--text-light)' }}>-</span>
                    )}
                  </td>
                  <td style={{ fontFamily: 'monospace', fontSize: '0.8125rem' }}>{log.ipAddress}</td>
                  <td>
                    <span className={`badge ${log.status === 'success' ? 'badge-approved' : 'badge-rejected'}`}>
                      {log.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
};

export default ManageLogs;
