import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { api } from '../../utils/api';
import { Search, Plus, Trash2, Edit, CheckCircle, XCircle } from 'lucide-react';

const ManageClubs = () => {
  const [clubs, setClubs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [search, setSearch] = useState('');

  const fetchClubs = async () => {
    setLoading(true);
    try {
      let url = '/clubs';
      if (search) url += `?search=${encodeURIComponent(search)}`;
      const res = await api.get(url);
      if (res.success) {
        setClubs(res.data);
      }
    } catch (err) {
      setError(err.message || 'Failed to fetch clubs list');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchClubs();
  }, []);

  const onSearchSubmit = (e) => {
    e.preventDefault();
    fetchClubs();
  };

  const deleteClub = async (id) => {
    if (!window.confirm('Are you sure you want to delete this club? This will remove all associated events and enrollments.')) return;
    try {
      const res = await api.delete(`/clubs/${id}`);
      if (res.success) {
        setClubs(clubs.filter((c) => c._id !== id));
      }
    } catch (err) {
      alert(err.message || 'Failed to delete club');
    }
  };

  const toggleStatus = async (club) => {
    const nextStatus = !club.isActive;
    try {
      const res = await api.put(`/clubs/${club._id}`, { isActive: nextStatus });
      if (res.success) {
        setClubs(clubs.map((c) => (c._id === club._id ? { ...c, isActive: nextStatus } : c)));
      }
    } catch (err) {
      alert(err.message || 'Failed to update club status');
    }
  };

  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem', flexWrap: 'wrap', gap: '1rem' }}>
        <div>
          <h1 style={{ fontSize: '1.75rem', fontWeight: 800, color: 'var(--primary-color)' }}>
            Manage Clubs
          </h1>
          <p style={{ color: 'var(--text-muted)' }}>
            Create student organizations, assign faculty coordinators, and modify details.
          </p>
        </div>
        <Link to="/admin/clubs/new" className="btn btn-primary">
          <Plus size={18} /> Add New Club
        </Link>
      </div>

      {/* Filter */}
      <div className="card" style={{ padding: '1.25rem', marginBottom: '2rem' }}>
        <form onSubmit={onSearchSubmit} style={{ display: 'flex', gap: '1rem' }}>
          <div style={{ flex: 1, position: 'relative' }}>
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
          <button type="submit" className="btn btn-primary">
            Search
          </button>
        </form>
      </div>

      {loading ? (
        <div style={{ textAlign: 'center', padding: '3rem', color: 'var(--text-muted)' }}>
          Loading clubs registry...
        </div>
      ) : error ? (
        <div className="alert alert-danger">{error}</div>
      ) : clubs.length === 0 ? (
        <div className="card" style={{ textAlign: 'center', padding: '4rem', color: 'var(--text-muted)' }}>
          <h3 style={{ fontSize: '1.25rem', fontWeight: 700, marginBottom: '0.5rem' }}>No Clubs Found</h3>
          <p>No clubs are currently listed in the system.</p>
        </div>
      ) : (
        <div className="table-container">
          <table>
            <thead>
              <tr>
                <th>Club Name & Category</th>
                <th>Coordinator</th>
                <th>Schedule</th>
                <th>Status</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {clubs.map((c) => (
                <tr key={c._id}>
                  <td>
                    <div style={{ fontWeight: 700 }}>{c.name}</div>
                    <span className="badge badge-info" style={{ fontSize: '0.65rem', marginTop: '0.25rem' }}>{c.category}</span>
                  </td>
                  <td>
                    <div>{c.coordinatorName}</div>
                    <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>{c.coordinatorEmail}</div>
                  </td>
                  <td>{c.meetingSchedule}</td>
                  <td>
                    <button
                      onClick={() => toggleStatus(c)}
                      className={`badge ${c.isActive ? 'badge-approved' : 'badge-rejected'}`}
                      style={{ border: 'none', cursor: 'pointer' }}
                      title="Toggle active status"
                    >
                      {c.isActive ? 'Active' : 'Inactive'}
                    </button>
                  </td>
                  <td>
                    <div style={{ display: 'flex', gap: '0.5rem' }}>
                      <Link to={`/admin/clubs/${c._id}/edit`} className="btn btn-secondary btn-sm" style={{ padding: '0.5rem' }}>
                        <Edit size={14} />
                      </Link>
                      <button onClick={() => deleteClub(c._id)} className="btn btn-danger btn-sm" style={{ padding: '0.5rem' }}>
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

export default ManageClubs;
