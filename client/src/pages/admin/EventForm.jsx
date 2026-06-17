import React, { useEffect, useState } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { api } from '../../utils/api';
import { ArrowLeft, Save, CalendarDays } from 'lucide-react';

const EventForm = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const isEdit = !!id;

  const [clubs, setClubs] = useState([]);
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    club: '', // ObjectId or empty string (College Main)
    venue: '',
    eventDate: '', // datetime-local format
    registrationRequired: false,
    isActive: true,
  });

  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  useEffect(() => {
    const fetchClubs = async () => {
      try {
        const res = await api.get('/clubs?isActive=true');
        if (res.success) {
          setClubs(res.data);
        }
      } catch (err) {
        console.error('Failed to load clubs', err);
      }
    };
    fetchClubs();

    if (isEdit) {
      const fetchEvent = async () => {
        setLoading(true);
        try {
          const res = await api.get(`/events/${id}`);
          if (res.success) {
            const ev = res.data;
            // Format Date object to YYYY-MM-DDThh:mm for datetime-local input
            if (ev.eventDate) {
              const dt = new Date(ev.eventDate);
              const formattedDate = new Date(dt.getTime() - dt.getTimezoneOffset() * 60000)
                .toISOString()
                .slice(0, 16);
              ev.eventDate = formattedDate;
            }
            // If club is null in db, set to empty string
            ev.club = ev.club?._id || '';
            setFormData(ev);
          }
        } catch (err) {
          setErrorMsg(err.message || 'Failed to load event details');
        } finally {
          setLoading(false);
        }
      };
      fetchEvent();
    }
  }, [id, isEdit]);

  const onChange = (e) => {
    const value = e.target.type === 'checkbox' ? e.target.checked : e.target.value;
    setFormData({ ...formData, [e.target.name]: value });
  };

  const onSubmit = async (e) => {
    e.preventDefault();
    setErrorMsg('');

    if (!formData.title || !formData.description || !formData.venue || !formData.eventDate) {
      setErrorMsg('Please fill in all required fields');
      return;
    }

    setLoading(true);
    try {
      let res;
      if (isEdit) {
        res = await api.put(`/events/${id}`, formData);
      } else {
        res = await api.post('/events', formData);
      }

      if (res.success) {
        navigate('/admin/events');
      }
    } catch (err) {
      setErrorMsg(err.message || 'Failed to save event information');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ maxWidth: '680px', margin: '0 auto' }}>
      {/* Back Link */}
      <Link to="/admin/events" style={{ display: 'inline-flex', alignItems: 'center', gap: '0.25rem', fontSize: '0.875rem', fontWeight: 600, color: 'var(--text-muted)', marginBottom: '1.5rem' }}>
        <ArrowLeft size={16} /> Back to Events
      </Link>

      <div className="card" style={{ padding: '2.5rem' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '1.5rem', borderBottom: '1px solid var(--border-color)', paddingBottom: '1rem' }}>
          <CalendarDays size={28} color="var(--primary-color)" />
          <h2 style={{ fontSize: '1.5rem', fontWeight: 800 }}>
            {isEdit ? 'Edit Scheduled Event' : 'Schedule New Campus Event'}
          </h2>
        </div>

        {errorMsg && (
          <div className="alert alert-danger" style={{ marginBottom: '1.5rem' }}>
            {errorMsg}
          </div>
        )}

        <form onSubmit={onSubmit}>
          <div className="form-group">
            <label htmlFor="title">Event Title *</label>
            <input
              type="text"
              id="title"
              name="title"
              value={formData.title}
              onChange={onChange}
              className="form-control"
              placeholder="e.g. CodeRed 2026 Annual Hackathon"
              required
            />
          </div>

          <div className="grid-2">
            <div className="form-group">
              <label htmlFor="club">Organizing Club (Optional)</label>
              <select
                id="club"
                name="club"
                value={formData.club}
                onChange={onChange}
                className="form-control"
              >
                <option value="">College / General Event</option>
                {clubs.map((c) => (
                  <option key={c._id} value={c._id}>
                    {c.name}
                  </option>
                ))}
              </select>
            </div>

            <div className="form-group">
              <label htmlFor="eventDate">Event Date & Time *</label>
              <input
                type="datetime-local"
                id="eventDate"
                name="eventDate"
                value={formData.eventDate}
                onChange={onChange}
                className="form-control"
                required
              />
            </div>
          </div>

          <div className="form-group">
            <label htmlFor="description">Event Description *</label>
            <textarea
              id="description"
              name="description"
              rows={4}
              value={formData.description}
              onChange={onChange}
              className="form-control"
              placeholder="Detail what the event covers, key highlights, and schedule..."
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="venue">Event Venue / Location *</label>
            <input
              type="text"
              id="venue"
              name="venue"
              value={formData.venue}
              onChange={onChange}
              className="form-control"
              placeholder="e.g. CSE Department Seminar Room 402"
              required
            />
          </div>

          <div className="grid-2" style={{ marginTop: '1.5rem' }}>
            <div className="form-group" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <input
                type="checkbox"
                id="registrationRequired"
                name="registrationRequired"
                checked={formData.registrationRequired}
                onChange={onChange}
                style={{ width: '1.25rem', height: '1.25rem', cursor: 'pointer' }}
              />
              <label htmlFor="registrationRequired" style={{ margin: 0, cursor: 'pointer', fontWeight: 600 }}>
                Registration Required
              </label>
            </div>

            <div className="form-group" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <input
                type="checkbox"
                id="isActive"
                name="isActive"
                checked={formData.isActive}
                onChange={onChange}
                style={{ width: '1.25rem', height: '1.25rem', cursor: 'pointer' }}
              />
              <label htmlFor="isActive" style={{ margin: 0, cursor: 'pointer', fontWeight: 600 }}>
                Active (Display on Student board)
              </label>
            </div>
          </div>

          <div style={{ display: 'flex', gap: '1rem', justifyContent: 'flex-end', marginTop: '2.5rem' }}>
            <Link to="/admin/events" className="btn btn-secondary">
              Cancel
            </Link>
            <button type="submit" className="btn btn-primary" disabled={loading}>
              <Save size={16} /> {loading ? 'Saving...' : 'Save & Publish Event'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default EventForm;
