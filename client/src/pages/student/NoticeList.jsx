import React, { useEffect, useState } from 'react';
import { api } from '../../utils/api';
import { Search, Filter, AlertTriangle, Calendar, Award } from 'lucide-react';

const NoticeList = () => {
  const [notices, setNotices] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  
  // Filters
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('');
  const [priority, setPriority] = useState('');

  const fetchNotices = async () => {
    setLoading(true);
    try {
      let url = '/notices?isActive=true';
      if (search) url += `&search=${encodeURIComponent(search)}`;
      if (category) url += `&category=${encodeURIComponent(category)}`;
      if (priority) url += `&priority=${encodeURIComponent(priority)}`;
      
      const res = await api.get(url);
      if (res.success) {
        setNotices(res.data);
      }
    } catch (err) {
      setError(err.message || 'Failed to fetch announcements.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchNotices();
  }, [category, priority]); // Fetch immediately on category/priority toggle

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    fetchNotices();
  };

  return (
    <div>
      {/* Header */}
      <div style={{ marginBottom: '2rem' }}>
        <h1 style={{ fontSize: '1.75rem', fontWeight: 800, color: 'var(--primary-color)' }}>
          College Notice Board
        </h1>
        <p style={{ color: 'var(--text-muted)' }}>
          View academic alerts, club announcements, events, and other notifications.
        </p>
      </div>

      {/* Search and Filters panel */}
      <div className="card" style={{ padding: '1.25rem', marginBottom: '2rem' }}>
        <form onSubmit={handleSearchSubmit} style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap', alignItems: 'center' }}>
          
          <div style={{ flex: '1 1 240px', position: 'relative' }}>
            <Search size={16} color="var(--text-light)" style={{ position: 'absolute', left: '1rem', top: '50%', transform: 'translateY(-50%)' }} />
            <input
              type="text"
              placeholder="Search announcements..."
              className="form-control"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              style={{ paddingLeft: '2.5rem' }}
            />
          </div>

          <div style={{ width: '160px' }}>
            <select
              className="form-control"
              value={category}
              onChange={(e) => setCategory(e.target.value)}
            >
              <option value="">All Categories</option>
              <option value="Academic">Academic</option>
              <option value="Club">Club</option>
              <option value="Sports">Sports</option>
              <option value="General">General</option>
            </select>
          </div>

          <div style={{ width: '160px' }}>
            <select
              className="form-control"
              value={priority}
              onChange={(e) => setPriority(e.target.value)}
            >
              <option value="">All Priorities</option>
              <option value="high">High</option>
              <option value="medium">Medium</option>
              <option value="low">Low</option>
            </select>
          </div>

          <button type="submit" className="btn btn-primary" style={{ height: '2.68rem' }}>
            Search
          </button>
        </form>
      </div>

      {/* Error or Loader */}
      {loading ? (
        <div style={{ textAlign: 'center', padding: '3rem', color: 'var(--text-muted)' }}>
          Loading notices...
        </div>
      ) : error ? (
        <div className="alert alert-danger">{error}</div>
      ) : notices.length === 0 ? (
        <div className="card" style={{ textAlign: 'center', padding: '4rem', color: 'var(--text-muted)' }}>
          <AlertTriangle size={48} color="var(--text-light)" style={{ margin: '0 auto 1rem auto' }} />
          <h3 style={{ fontSize: '1.25rem', fontWeight: 700, marginBottom: '0.5rem' }}>No Notices Found</h3>
          <p>Try refining your search keyword or clearing the filters.</p>
        </div>
      ) : (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
          {notices.map((notice) => (
            <div key={notice._id} className="card" style={{
              borderLeft: notice.priority === 'high' ? '5px solid var(--danger-color)' : '1px solid var(--border-color)',
              padding: '2rem'
            }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: '0.5rem', marginBottom: '1rem' }}>
                <div>
                  <span className="badge badge-info" style={{ marginRight: '0.5rem' }}>{notice.category}</span>
                  <span className={`badge ${notice.priority === 'high' ? 'badge-rejected' : notice.priority === 'medium' ? 'badge-pending' : 'badge-approved'}`}>
                    {notice.priority} Priority
                  </span>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.8125rem', color: 'var(--text-muted)', fontWeight: 500 }}>
                  <Calendar size={14} />
                  <span>Posted: {new Date(notice.createdAt).toLocaleDateString()}</span>
                </div>
              </div>

              <h2 style={{ fontSize: '1.25rem', fontWeight: 800, marginBottom: '1rem', color: 'var(--primary-color)' }}>
                {notice.title}
              </h2>

              <p style={{ color: 'var(--text-main)', fontSize: '0.9375rem', lineHeight: 1.6, whiteSpace: 'pre-wrap', marginBottom: '1.5rem' }}>
                {notice.description}
              </p>

              <div style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                paddingTop: '1rem',
                borderTop: '1px solid var(--border-color)',
                fontSize: '0.8125rem',
                color: 'var(--text-muted)'
              }}>
                <span style={{ display: 'flex', alignItems: 'center', gap: '0.25rem' }}>
                  <Award size={14} /> Published by: <strong>{notice.publishedBy?.name}</strong> ({notice.publishedBy?.role})
                </span>
                {notice.expiryDate && (
                  <span>
                    Valid until: {new Date(notice.expiryDate).toLocaleDateString()}
                  </span>
                )}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default NoticeList;
