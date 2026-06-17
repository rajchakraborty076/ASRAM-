import React, { useEffect, useState } from 'react';
import { api } from '../../utils/api';
import { Search, CalendarDays, MapPin, Tag, ShieldCheck } from 'lucide-react';

const EventsPage = () => {
  const [events, setEvents] = useState([]);
  const [clubs, setClubs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Filters
  const [search, setSearch] = useState('');
  const [clubFilter, setClubFilter] = useState('');
  const [upcomingFilter, setUpcomingFilter] = useState('true'); // Default to showing upcoming events

  const fetchData = async () => {
    setLoading(true);
    try {
      // Get all active clubs for the dropdown filter list
      const clubsRes = await api.get('/clubs?isActive=true');
      if (clubsRes.success) {
        setClubs(clubsRes.data);
      }

      // Query events
      let url = `/events?isActive=true&upcoming=${upcomingFilter}`;
      if (search) url += `&search=${encodeURIComponent(search)}`;
      if (clubFilter) url += `&club=${encodeURIComponent(clubFilter)}`;

      const eventsRes = await api.get(url);
      if (eventsRes.success) {
        setEvents(eventsRes.data);
      }
    } catch (err) {
      setError(err.message || 'Failed to load campus events.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, [clubFilter, upcomingFilter]); // Trigger load on filters toggle

  const onSubmitSearch = (e) => {
    e.preventDefault();
    fetchData();
  };

  return (
    <div>
      {/* Header */}
      <div style={{ marginBottom: '2rem' }}>
        <h1 style={{ fontSize: '1.75rem', fontWeight: 800, color: 'var(--primary-color)' }}>
          Campus Events Calendar
        </h1>
        <p style={{ color: 'var(--text-muted)' }}>
          Keep track of college hackathons, cultural festivals, open mics, and webinars.
        </p>
      </div>

      {/* Search & Filters */}
      <div className="card" style={{ padding: '1.25rem', marginBottom: '2.5rem' }}>
        <form onSubmit={onSubmitSearch} style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap', alignItems: 'center' }}>
          
          <div style={{ flex: '1 1 260px', position: 'relative' }}>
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

          <div style={{ width: '180px' }}>
            <select
              className="form-control"
              value={clubFilter}
              onChange={(e) => setClubFilter(e.target.value)}
            >
              <option value="">All Organizing Clubs</option>
              {clubs.map((c) => (
                <option key={c._id} value={c._id}>
                  {c.name}
                </option>
              ))}
            </select>
          </div>

          <div style={{ width: '180px' }}>
            <select
              className="form-control"
              value={upcomingFilter}
              onChange={(e) => setUpcomingFilter(e.target.value)}
            >
              <option value="true">Upcoming Events</option>
              <option value="false">All Events (Past & Future)</option>
            </select>
          </div>

          <button type="submit" className="btn btn-primary">
            Search
          </button>
        </form>
      </div>

      {/* Loader / Error / Grid */}
      {loading ? (
        <div style={{ textAlign: 'center', padding: '3rem', color: 'var(--text-muted)' }}>
          Loading events list...
        </div>
      ) : error ? (
        <div className="alert alert-danger">{error}</div>
      ) : events.length === 0 ? (
        <div className="card" style={{ textAlign: 'center', padding: '4rem', color: 'var(--text-muted)' }}>
          <CalendarDays size={48} color="var(--text-light)" style={{ margin: '0 auto 1rem auto' }} />
          <h3 style={{ fontSize: '1.25rem', fontWeight: 700, marginBottom: '0.5rem' }}>No Events Found</h3>
          <p>There are no active events listed for the selected filters.</p>
        </div>
      ) : (
        <div className="grid-3">
          {events.map((event) => (
            <div key={event._id} className="card" style={{ display: 'flex', flexDirection: 'column', height: '100%' }}>
              
              {/* Event Date Block */}
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.25rem' }}>
                <span className="badge badge-info">{event.club?.category || 'General'}</span>
                
                <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)', fontWeight: 600 }}>
                  ⏰ {new Date(event.eventDate).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                </span>
              </div>

              {/* Title & Description */}
              <h3 style={{ fontSize: '1.125rem', fontWeight: 800, color: 'var(--primary-color)', marginBottom: '0.75rem' }}>
                {event.title}
              </h3>
              <p style={{ fontSize: '0.875rem', color: 'var(--text-muted)', lineHeight: 1.5, marginBottom: '1.5rem', flex: 1 }}>
                {event.description}
              </p>

              {/* Details Footer */}
              <div style={{
                borderTop: '1px solid var(--border-color)',
                paddingTop: '1rem',
                display: 'flex',
                flexDirection: 'column',
                gap: '0.5rem',
                fontSize: '0.8125rem',
                color: 'var(--text-muted)'
              }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                  <CalendarDays size={14} color="var(--primary-color)" />
                  <span>Date: <strong>{new Date(event.eventDate).toLocaleDateString()}</strong></span>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                  <MapPin size={14} color="var(--primary-color)" />
                  <span>Venue: <strong>{event.venue}</strong></span>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                  <Tag size={14} color="var(--primary-color)" />
                  <span>Organizer: <strong>{event.club?.name || 'ASRAM College'}</strong></span>
                </div>
              </div>

              {/* Registration Flag */}
              {event.registrationRequired && (
                <div style={{
                  marginTop: '1.25rem',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.5rem',
                  fontSize: '0.75rem',
                  fontWeight: 700,
                  color: 'var(--success-color)',
                  backgroundColor: 'var(--success-light)',
                  padding: '0.5rem',
                  borderRadius: 'var(--radius-sm)',
                  justifyContent: 'center'
                }}>
                  <ShieldCheck size={14} /> Registration Required
                </div>
              )}

            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default EventsPage;
