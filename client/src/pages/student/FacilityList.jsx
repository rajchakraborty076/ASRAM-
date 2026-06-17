import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { api } from '../../utils/api';
import { Search, Landmark, ArrowRight, CheckCircle2, XCircle } from 'lucide-react';

const FacilityList = () => {
  const [facilities, setFacilities] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [search, setSearch] = useState('');

  const fetchFacilities = async () => {
    setLoading(true);
    try {
      let url = '/facilities';
      if (search) url += `?search=${encodeURIComponent(search)}`;
      
      const res = await api.get(url);
      if (res.success) {
        setFacilities(res.data);
      }
    } catch (err) {
      setError(err.message || 'Failed to load college facilities');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchFacilities();
  }, []);

  const onSubmitSearch = (e) => {
    e.preventDefault();
    fetchFacilities();
  };

  return (
    <div>
      {/* Header */}
      <div style={{ marginBottom: '2rem' }}>
        <h1 style={{ fontSize: '1.75rem', fontWeight: 800, color: 'var(--primary-color)' }}>
          College Facilities & Labs
        </h1>
        <p style={{ color: 'var(--text-muted)' }}>
          View operational details, guidelines, and access procedures for campus facilities.
        </p>
      </div>

      {/* Search panel */}
      <div className="card" style={{ padding: '1.25rem', marginBottom: '2.5rem' }}>
        <form onSubmit={onSubmitSearch} style={{ display: 'flex', gap: '1rem' }}>
          <div style={{ flex: 1, position: 'relative' }}>
            <Search size={16} color="var(--text-light)" style={{ position: 'absolute', left: '1rem', top: '50%', transform: 'translateY(-50%)' }} />
            <input
              type="text"
              placeholder="Search by facility name or location..."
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

      {loading ? (
        <div style={{ textAlign: 'center', padding: '3rem', color: 'var(--text-muted)' }}>
          Loading facilities...
        </div>
      ) : error ? (
        <div className="alert alert-danger">{error}</div>
      ) : facilities.length === 0 ? (
        <div className="card" style={{ textAlign: 'center', padding: '4rem', color: 'var(--text-muted)' }}>
          <Landmark size={48} color="var(--text-light)" style={{ margin: '0 auto 1rem auto' }} />
          <h3 style={{ fontSize: '1.25rem', fontWeight: 700, marginBottom: '0.5rem' }}>No Facilities Found</h3>
          <p>We couldn't find any campus facilities matching your criteria.</p>
        </div>
      ) : (
        <div className="grid-3">
          {facilities.map((facility) => (
            <div key={facility._id} className="card" style={{ display: 'flex', flexDirection: 'column', padding: 0, overflow: 'hidden', height: '100%' }}>
              
              {/* Image banner */}
              <div style={{ height: '150px', backgroundColor: 'var(--primary-color)', overflow: 'hidden', position: 'relative' }}>
                {facility.image ? (
                  <img src={facility.image} alt={facility.name} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                ) : (
                  <div style={{ width: '100%', height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#ffffff' }}>
                    <Landmark size={40} />
                  </div>
                )}
                
                {/* Availability Badge */}
                <span className={`badge ${facility.isAvailable ? 'badge-approved' : 'badge-rejected'}`} style={{ position: 'absolute', top: '0.75rem', right: '0.75rem', fontSize: '0.75rem', fontWeight: 700 }}>
                  {facility.isAvailable ? 'Available' : 'Unavailable'}
                </span>
              </div>

              {/* Card Body */}
              <div style={{ padding: '1.5rem', flex: 1, display: 'flex', flexDirection: 'column' }}>
                <span style={{ fontSize: '0.75rem', fontWeight: 600, color: 'var(--text-muted)', textTransform: 'uppercase', marginBottom: '0.25rem' }}>
                  {facility.type}
                </span>
                <h3 style={{ fontSize: '1.125rem', fontWeight: 800, marginBottom: '0.75rem', color: 'var(--text-main)' }}>
                  {facility.name}
                </h3>
                <p style={{ fontSize: '0.875rem', color: 'var(--text-muted)', marginBottom: '1.25rem', display: '-webkit-box', WebkitLineClamp: 3, WebkitBoxOrient: 'vertical', overflow: 'hidden', lineHeight: 1.5 }}>
                  {facility.description}
                </p>

                {/* Location & timing */}
                <div style={{ marginTop: 'auto', borderTop: '1px solid var(--border-color)', paddingTop: '1rem', fontSize: '0.75rem', color: 'var(--text-muted)', display: 'flex', flexDirection: 'column', gap: '0.25rem' }}>
                  <div>📍 Location: <strong>{facility.location}</strong></div>
                  <div>🕒 Hours: <strong>{facility.openingHours}</strong></div>
                </div>

                <div style={{ marginTop: '1.25rem' }}>
                  <Link to={`/student/facilities/${facility._id}`} className="btn btn-secondary btn-full btn-sm" style={{ display: 'flex', justifyContent: 'center' }}>
                    View Access Guidelines <ArrowRight size={14} />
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

export default FacilityList;
