import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { api } from '../../utils/api';
import { Search, Plus, Trash2, Edit, CalendarDays } from 'lucide-react';

const ManageEvents = () => {
  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [search, setSearch] = useState('');

  const fetchEvents = async () => {
    setLoading(true);
    try {
      let url = '/events';
      if (search) url += `?search=${encodeURIComponent(search)}`;
      const res = await api.get(url);
      if (res.success) {
        setEvents(res.data);
      }
    } catch (err) {
      setError(err.message || 'Failed to fetch events list');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchEvents();
  }, []);

  const onSearchSubmit = (e) => {
    e.preventDefault();
    fetchEvents();
  };

  const deleteEvent = async (id) => {
    if (!window.confirm('Are you sure you want to cancel and delete this event?')) return;
    try {
      const res = await api.delete(`/events/${id}`);
      if (res.success) {
        setEvents(events.filter((e) => e._id !== id));
      }
    } catch (err) {
      alert(err.message || 'Failed to delete event');
    }
  };

  const toggleStatus = async (event) => {
    const nextStatus = !event.isActive;
    try {
      const res = await api.put(`/events/${event._id}`, { isActive: nextStatus });
      if (res.success) {
        setEvents(events.map((e) => (e._id === event._id ? { ...e, isActive: nextStatus } : e)));
      }
    } catch (err) {
      alert(err.message || 'Failed to update event status');
    }
  };

  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem', flexWrap: 'wrap', gap: '1rem' }}>
        <div>
          <h1 style={{ fontSize: '1.75rem', fontWeight: 800, color: 'var(--primary-color)' }}>
            Manage Events
          </h1>
          <p style={{ color: 'var(--text-muted)' }}>
            Schedule and publish workshops, hackathons, webinars, and cultural activities.
          </p>
        </div>
        <Link to="/admin/events/new" className="btn btn-primary">
          <Plus size={18} /> Add New Event
        </Link>
      </div>

      {/* Search Bar */}
      <div className="card" style={{ padding: '1.25rem', marginBottom: '2rem' }}>
        <form onSubmit={onSearchSubmit} style={{ display: 'flex', gap: '1rem' }}>
          <div style={{ flex: 1, position: 'relative' }}>
            <Search size={16} color="var(--text-light)" style={{ position: 'absolute', left: '1rem', top: '50%', transform: 'translateY(-50%)' }} />
            <input
              type="text"
              placeholder="Search by event title, venue..."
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
          Loading events...
        </div>
      ) : error ? (
        <div className="alert alert-danger">{error}</div>
      ) : events.length === 0 ? (
        <div className="card" style={{ textAlign: 'center', padding: '4rem', color: 'var(--text-muted)' }}>
          <h3 style={{ fontSize: '1.25rem', fontWeight: 700, marginBottom: '0.5rem' }}>No Events Found</h3>
          <p>No upcoming events are listed.</p>
        </div>
      ) : (
        <div className="table-container">
          <table>
            <thead>
              <tr>
                <th>Event Title & Organizer</th>
                <th>Event Date & Time</th>
                <th>Venue</th>
                <th>Reg. Required</th>
                <th>Status</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {events.map((ev) => (
                <tr key={ev._id}>
                  <td>
                    <div style={{ fontWeight: 700 }}>{ev.title}</div>
                    <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>
                      Organizer: {ev.club?.name || 'College Main'}
                    </div>
                  </td>
                  <td>
                    <div>{new Date(ev.eventDate).toLocaleDateString()}</div>
                    <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>
                      ⏰ {new Date(ev.eventDate).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                    </div>
                  </td>
                  <td>{ev.venue}</td>
                  <td>
                    <span className={`badge ${ev.registrationRequired ? 'badge-pending' : 'badge-info'}`}>
                      {ev.registrationRequired ? 'Required' : 'Not Required'}
                    </span>
                  </td>
                  <td>
                    <button
                      onClick={() => toggleStatus(ev)}
                      className={`badge ${ev.isActive ? 'badge-approved' : 'badge-rejected'}`}
                      style={{ border: 'none', cursor: 'pointer' }}
                      title="Toggle active status"
                    >
                      {ev.isActive ? 'Active' : 'Inactive'}
                    </button>
                  </td>
                  <td>
                    <div style={{ display: 'flex', gap: '0.5rem' }}>
                      <Link to={`/admin/events/${ev._id}/edit`} className="btn btn-secondary btn-sm" style={{ padding: '0.5rem' }}>
                        <Edit size={14} />
                      </Link>
                      <button onClick={() => deleteEvent(ev._id)} className="btn btn-danger btn-sm" style={{ padding: '0.5rem' }}>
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

export default ManageEvents;
