import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { api } from '../../utils/api';
import { Search, Plus, Trash2, Edit, Calendar } from 'lucide-react';

const ManageNotices = () => {
  const [notices, setNotices] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [search, setSearch] = useState('');

  const fetchNotices = async () => {
    setLoading(true);
    try {
      let url = '/notices';
      const params = [];
      if (search) params.push(`search=${encodeURIComponent(search)}`);
      
      if (params.length > 0) {
        url += `?${params.join('&')}`;
      }

      const res = await api.get(url);
      if (res.success) {
        setNotices(res.data);
      }
    } catch (err) {
      setError(err.message || 'Failed to fetch notices');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchNotices();
  }, []);

  const onSearchSubmit = (e) => {
    e.preventDefault();
    fetchNotices();
  };

  const deleteNotice = async (id) => {
    if (!window.confirm('Are you sure you want to delete this notice?')) return;
    try {
      const res = await api.delete(`/notices/${id}`);
      if (res.success) {
        setNotices(notices.filter((n) => n._id !== id));
      }
    } catch (err) {
      alert(err.message || 'Failed to delete notice');
    }
  };

  const toggleStatus = async (notice) => {
    const nextStatus = !notice.isActive;
    try {
      const res = await api.put(`/notices/${notice._id}`, { isActive: nextStatus });
      if (res.success) {
        setNotices(notices.map((n) => (n._id === notice._id ? { ...n, isActive: nextStatus } : n)));
      }
    } catch (err) {
      alert(err.message || 'Failed to toggle notice status');
    }
  };

  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem', flexWrap: 'wrap', gap: '1rem' }}>
        <div>
          <h1 style={{ fontSize: '1.75rem', fontWeight: 800, color: 'var(--primary-color)' }}>
            Manage Notices & Announcements
          </h1>
          <p style={{ color: 'var(--text-muted)' }}>
            Publish updates, general reports, notifications, and examination notices.
          </p>
        </div>
        <Link to="/admin/notices/new" className="btn btn-primary">
          <Plus size={18} /> Publish Notice
        </Link>
      </div>

      {/* Filter panel */}
      <div className="card" style={{ padding: '1.25rem', marginBottom: '2rem' }}>
        <form onSubmit={onSearchSubmit} style={{ display: 'flex', gap: '1rem' }}>
          <div style={{ flex: 1, position: 'relative' }}>
            <Search size={16} color="var(--text-light)" style={{ position: 'absolute', left: '1rem', top: '50%', transform: 'translateY(-50%)' }} />
            <input
              type="text"
              placeholder="Search by notice title, keywords..."
              className="form-control"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              style={{ paddingLeft: '2.5rem' }}
            />
          </div>
          <button type="submit" className="btn btn-primary">
            Search
          </button>
        </form>
      </div>

      {/* Grid or Table */}
      {loading ? (
        <div style={{ textAlign: 'center', padding: '3rem', color: 'var(--text-muted)' }}>
          Loading announcements...
        </div>
      ) : error ? (
        <div className="alert alert-danger">{error}</div>
      ) : notices.length === 0 ? (
        <div className="card" style={{ textAlign: 'center', padding: '4rem', color: 'var(--text-muted)' }}>
          <h3 style={{ fontSize: '1.25rem', fontWeight: 700, marginBottom: '0.5rem' }}>No Notices Published</h3>
          <p>No notices found in the system matching search.</p>
        </div>
      ) : (
        <div className="table-container">
          <table>
            <thead>
              <tr>
                <th>Title & Category</th>
                <th>Priority</th>
                <th>Author</th>
                <th>Expiry</th>
                <th>Status</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {notices.map((n) => (
                <tr key={n._id}>
                  <td>
                    <div style={{ fontWeight: 700, color: 'var(--text-main)', maxWidth: '300px', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                      {n.title}
                    </div>
                    <span className="badge badge-info" style={{ fontSize: '0.65rem', marginTop: '0.25rem' }}>{n.category}</span>
                  </td>
                  <td>
                    <span className={`badge ${n.priority === 'high' ? 'badge-rejected' : n.priority === 'medium' ? 'badge-pending' : 'badge-approved'}`}>
                      {n.priority}
                    </span>
                  </td>
                  <td>{n.publishedBy?.name || 'Administrator'}</td>
                  <td>
                    <span style={{ fontSize: '0.8125rem' }}>
                      {n.expiryDate ? new Date(n.expiryDate).toLocaleDateString() : 'Never'}
                    </span>
                  </td>
                  <td>
                    <button
                      onClick={() => toggleStatus(n)}
                      className={`badge ${n.isActive ? 'badge-approved' : 'badge-rejected'}`}
                      style={{ border: 'none', cursor: 'pointer' }}
                      title="Click to toggle status"
                    >
                      {n.isActive ? 'Active' : 'Inactive'}
                    </button>
                  </td>
                  <td>
                    <div style={{ display: 'flex', gap: '0.5rem' }}>
                      <Link to={`/admin/notices/${n._id}/edit`} className="btn btn-secondary btn-sm" style={{ padding: '0.5rem' }}>
                        <Edit size={14} />
                      </Link>
                      <button onClick={() => deleteNotice(n._id)} className="btn btn-danger btn-sm" style={{ padding: '0.5rem' }}>
                        <Trash2 size={14} />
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
  );
};

export default ManageNotices;
