import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { api } from '../../utils/api';
import { Search, Plus, Trash2, Edit, Landmark } from 'lucide-react';

const ManageFacilities = () => {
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
      setError(err.message || 'Failed to fetch facilities list');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchFacilities();
  }, []);

  const onSearchSubmit = (e) => {
    e.preventDefault();
    fetchFacilities();
  };

  const deleteFacility = async (id) => {
    if (!window.confirm('Are you sure you want to delete this facility? This will remove all guidelines.')) return;
    try {
      const res = await api.delete(`/facilities/${id}`);
      if (res.success) {
        setFacilities(facilities.filter((f) => f._id !== id));
      }
    } catch (err) {
      alert(err.message || 'Failed to delete facility');
    }
  };

  const toggleAvailability = async (facility) => {
    const nextVal = !facility.isAvailable;
    try {
      const res = await api.put(`/facilities/${facility._id}`, { isAvailable: nextVal });
      if (res.success) {
        setFacilities(facilities.map((f) => (f._id === facility._id ? { ...f, isAvailable: nextVal } : f)));
      }
    } catch (err) {
      alert(err.message || 'Failed to update availability status');
    }
  };

  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem', flexWrap: 'wrap', gap: '1rem' }}>
        <div>
          <h1 style={{ fontSize: '1.75rem', fontWeight: 800, color: 'var(--primary-color)' }}>
            Manage Facilities
          </h1>
          <p style={{ color: 'var(--text-muted)' }}>
            Configure labs, libraries, gyms, and sports grounds. Set accessibility guidelines.
          </p>
        </div>
        <Link to="/admin/facilities/new" className="btn btn-primary">
          <Plus size={18} /> Add Facility
        </Link>
      </div>

      {/* Filters */}
      <div className="card" style={{ padding: '1.25rem', marginBottom: '2rem' }}>
        <form onSubmit={onSearchSubmit} style={{ display: 'flex', gap: '1rem' }}>
          <div style={{ flex: 1, position: 'relative' }}>
            <Search size={16} color="var(--text-light)" style={{ position: 'absolute', left: '1rem', top: '50%', transform: 'translateY(-50%)' }} />
            <input
              type="text"
              placeholder="Search facilities by name, location..."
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

      {/* List */}
      {loading ? (
        <div style={{ textAlign: 'center', padding: '3rem', color: 'var(--text-muted)' }}>
          Loading facilities...
        </div>
      ) : error ? (
        <div className="alert alert-danger">{error}</div>
      ) : facilities.length === 0 ? (
        <div className="card" style={{ textAlign: 'center', padding: '4rem', color: 'var(--text-muted)' }}>
          <h3 style={{ fontSize: '1.25rem', fontWeight: 700, marginBottom: '0.5rem' }}>No Facilities Listed</h3>
          <p>No facilities have been registered yet.</p>
        </div>
      ) : (
        <div className="table-container">
          <table>
            <thead>
              <tr>
                <th>Facility Name & Type</th>
                <th>Location</th>
                <th>Opening Hours</th>
                <th>Contact Person</th>
                <th>Availability</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {facilities.map((f) => (
                <tr key={f._id}>
                  <td>
                    <div style={{ fontWeight: 700 }}>{f.name}</div>
                    <span className="badge badge-info" style={{ fontSize: '0.65rem', marginTop: '0.25rem' }}>{f.type}</span>
                  </td>
                  <td>{f.location}</td>
                  <td>{f.openingHours}</td>
                  <td>{f.contactPerson}</td>
                  <td>
                    <button
                      onClick={() => toggleAvailability(f)}
                      className={`badge ${f.isAvailable ? 'badge-approved' : 'badge-rejected'}`}
                      style={{ border: 'none', cursor: 'pointer' }}
                      title="Toggle availability"
                    >
                      {f.isAvailable ? 'Available' : 'Unavailable'}
                    </button>
                  </td>
                  <td>
                    <div style={{ display: 'flex', gap: '0.5rem' }}>
                      <Link to={`/admin/facilities/${f._id}/edit`} className="btn btn-secondary btn-sm" style={{ padding: '0.5rem' }}>
                        <Edit size={14} />
                      </Link>
                      <button onClick={() => deleteFacility(f._id)} className="btn btn-danger btn-sm" style={{ padding: '0.5rem' }}>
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

export default ManageFacilities;
