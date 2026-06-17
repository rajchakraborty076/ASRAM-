import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { api } from '../../utils/api';
import { Search, Compass, Info, ArrowRight } from 'lucide-react';

const ClubDirectory = () => {
  const [clubs, setClubs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Filters
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('');

  const fetchClubs = async () => {
    setLoading(true);
    try {
      let url = '/clubs?isActive=true';
      if (search) url += `&search=${encodeURIComponent(search)}`;
      if (category) url += `&category=${encodeURIComponent(category)}`;

      const res = await api.get(url);
      if (res.success) {
        setClubs(res.data);
      }
    } catch (err) {
      setError(err.message || 'Failed to fetch clubs directory.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchClubs();
  }, [category]);

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    fetchClubs();
  };

  return (
    <div>
      {/* Header */}
      <div style={{ marginBottom: '2rem' }}>
        <h1 style={{ fontSize: '1.75rem', fontWeight: 800, color: 'var(--primary-color)' }}>
          Clubs & Societies Directory
        </h1>
        <p style={{ color: 'var(--text-muted)' }}>
          Explore, participate, and build skills by enrolling in student activities.
        </p>
      </div>

      {/* Search Bar & Filters */}
      <div className="card" style={{ padding: '1.25rem', marginBottom: '2.5rem' }}>
        <form onSubmit={handleSearchSubmit} style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
          
          <div style={{ flex: '1 1 280px', position: 'relative' }}>
            <Search size={16} color="var(--text-light)" style={{ position: 'absolute', left: '1rem', top: '50%', transform: 'translateY(-50%)' }} />
            <input
              type="text"
              placeholder="Search by club name or coordinator..."
              className="form-control"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              style={{ paddingLeft: '2.5rem' }}
            />
          </div>

          <div style={{ width: '200px' }}>
            <select
              className="form-control"
              value={category}
              onChange={(e) => setCategory(e.target.value)}
            >
              <option value="">All Categories</option>
              <option value="Technical">Technical</option>
              <option value="Cultural">Cultural</option>
              <option value="Sports">Sports</option>
              <option value="NSS">NSS</option>
              <option value="Drama">Drama</option>
              <option value="Literary">Literary</option>
            </select>
          </div>

          <button type="submit" className="btn btn-primary">
            Search
          </button>
        </form>
      </div>

      {/* Error / Loader / Grid */}
      {loading ? (
        <div style={{ textAlign: 'center', padding: '3rem', color: 'var(--text-muted)' }}>
          Loading clubs directory...
        </div>
      ) : error ? (
        <div className="alert alert-danger">{error}</div>
      ) : clubs.length === 0 ? (
        <div className="card" style={{ textAlign: 'center', padding: '4rem', color: 'var(--text-muted)' }}>
          <Compass size={48} color="var(--text-light)" style={{ margin: '0 auto 1rem auto' }} />
          <h3 style={{ fontSize: '1.25rem', fontWeight: 700, marginBottom: '0.5rem' }}>No Clubs Found</h3>
          <p>No active clubs match your search parameters. Try adjusting filters.</p>
        </div>
      ) : (
        <div className="grid-3">
          {clubs.map((club) => (
            <div key={club._id} className="card" style={{ display: 'flex', flexDirection: 'column', height: '100%', padding: 0, overflow: 'hidden' }}>
              {/* Image banner */}
              <div style={{ height: '140px', overflow: 'hidden', position: 'relative', backgroundColor: 'var(--primary-color)' }}>
                {club.image ? (
                  <img
                    src={club.image}
                    alt={club.name}
                    style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                  />
                ) : (
                  <div style={{ width: '100%', height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#ffffff' }}>
                    <Compass size={40} />
                  </div>
                )}
                <span className="badge badge-info" style={{ position: 'absolute', top: '0.75rem', right: '0.75rem', backgroundColor: 'rgba(30, 58, 138, 0.95)', color: '#ffffff', border: 'none' }}>
                  {club.category}
                </span>
              </div>

              {/* Card Body */}
              <div style={{ padding: '1.5rem', flex: 1, display: 'flex', flexDirection: 'column' }}>
                <h3 style={{ fontSize: '1.125rem', fontWeight: 800, marginBottom: '0.75rem', color: 'var(--text-main)' }}>
                  {club.name}
                </h3>
                <p style={{ fontSize: '0.875rem', color: 'var(--text-muted)', marginBottom: '1.25rem', display: '-webkit-box', WebkitLineClamp: 3, WebkitBoxOrient: 'vertical', overflow: 'hidden', lineHeight: 1.5 }}>
                  {club.description}
                </p>

                {/* Coordinator & Meeting schedule */}
                <div style={{ marginTop: 'auto', borderTop: '1px solid var(--border-color)', paddingTop: '1rem', fontSize: '0.75rem', color: 'var(--text-muted)', display: 'flex', flexDirection: 'column', gap: '0.25rem' }}>
                  <div>📅 Schedule: <strong>{club.meetingSchedule}</strong></div>
                  <div>👤 Coordinator: <strong>{club.coordinatorName}</strong></div>
                </div>

                <div style={{ marginTop: '1.25rem' }}>
                  <Link to={`/student/clubs/${club._id}`} className="btn btn-secondary btn-full btn-sm" style={{ display: 'flex', justifyContent: 'center' }}>
                    View Details & Enroll <ArrowRight size={14} />
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default ClubDirectory;
