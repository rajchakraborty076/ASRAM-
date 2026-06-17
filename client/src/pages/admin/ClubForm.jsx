import React, { useEffect, useState } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { api } from '../../utils/api';
import { ArrowLeft, Save, School } from 'lucide-react';

const ClubForm = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const isEdit = !!id;

  const [formData, setFormData] = useState({
    name: '',
    category: 'Technical',
    description: '',
    coordinatorName: '',
    coordinatorEmail: '',
    meetingSchedule: '',
    image: '',
    isActive: true,
  });

  const [faculties, setFaculties] = useState([]);
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  useEffect(() => {
    const fetchFaculties = async () => {
      try {
        const res = await api.get('/users');
        if (res.success) {
          // Filter for faculty and admin users who can coordinate clubs
          const facultyUsers = res.data.filter(u => u.role === 'faculty' || u.role === 'admin');
          setFaculties(facultyUsers);
        }
      } catch (err) {
        console.error('Failed to load faculties list', err);
      }
    };
    fetchFaculties();

    if (isEdit) {
      const fetchClub = async () => {
        setLoading(true);
        try {
          const res = await api.get(`/clubs/${id}`);
          if (res.success) {
            setFormData(res.data);
          }
        } catch (err) {
          setErrorMsg(err.message || 'Failed to load club information');
        } finally {
          setLoading(false);
        }
      };
      fetchClub();
    }
  }, [id, isEdit]);

  const onChange = (e) => {
    const value = e.target.type === 'checkbox' ? e.target.checked : e.target.value;
    setFormData({ ...formData, [e.target.name]: value });
  };

  const handleFacultyChange = (e) => {
    const email = e.target.value;
    if (!email) {
      setFormData({
        ...formData,
        coordinatorName: '',
        coordinatorEmail: ''
      });
      return;
    }
    const selected = faculties.find(f => f.email === email);
    if (selected) {
      setFormData({
        ...formData,
        coordinatorName: selected.name,
        coordinatorEmail: selected.email
      });
    }
  };

  const onSubmit = async (e) => {
    e.preventDefault();
    setErrorMsg('');

    if (!formData.name || !formData.coordinatorName || !formData.coordinatorEmail || !formData.meetingSchedule) {
      setErrorMsg('Please fill in all required fields (Name, Coordinator selection, and Schedule)');
      return;
    }

    setLoading(true);
    try {
      let res;
      if (isEdit) {
        res = await api.put(`/clubs/${id}`, formData);
      } else {
        res = await api.post('/clubs', formData);
      }

      if (res.success) {
        navigate('/admin/clubs');
      }
    } catch (err) {
      setErrorMsg(err.message || 'Failed to save club details');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ maxWidth: '680px', margin: '0 auto' }}>
      {/* Back button */}
      <Link to="/admin/clubs" style={{ display: 'inline-flex', alignItems: 'center', gap: '0.25rem', fontSize: '0.875rem', fontWeight: 600, color: 'var(--text-muted)', marginBottom: '1.5rem' }}>
        <ArrowLeft size={16} /> Back to Clubs
      </Link>

      <div className="card" style={{ padding: '2.5rem' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '1.5rem', borderBottom: '1px solid var(--border-color)', paddingBottom: '1rem' }}>
          <School size={28} color="var(--primary-color)" />
          <h2 style={{ fontSize: '1.5rem', fontWeight: 800 }}>
            {isEdit ? 'Edit Club Profile' : 'Register New Student Club'}
          </h2>
        </div>

        {errorMsg && (
          <div className="alert alert-danger" style={{ marginBottom: '1.5rem' }}>
            {errorMsg}
          </div>
        )}

        <form onSubmit={onSubmit}>
          <div className="grid-2">
            <div className="form-group">
              <label htmlFor="name">Club Name *</label>
              <input
                type="text"
                id="name"
                name="name"
                value={formData.name}
                onChange={onChange}
                className="form-control"
                placeholder="e.g. ByteCraft Code Club"
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="category">Club Category *</label>
              <select
                id="category"
                name="category"
                value={formData.category}
                onChange={onChange}
                className="form-control"
              >
                <option value="Technical">Technical</option>
                <option value="Cultural">Cultural</option>
                <option value="Sports">Sports</option>
                <option value="NSS">NSS</option>
                <option value="Drama">Drama</option>
                <option value="Literary">Literary</option>
              </select>
            </div>
          </div>

          <div className="form-group">
            <label htmlFor="description">Club Description *</label>
            <textarea
              id="description"
              name="description"
              rows={5}
              value={formData.description}
              onChange={onChange}
              className="form-control"
              placeholder="Provide a description of the club activities and objective..."
              required
            />
          </div>

          {/* Faculty Coordinator Dropdown */}
          <div className="form-group">
            <label htmlFor="coordinatorSelect">Responsible Faculty Coordinator *</label>
            <select
              id="coordinatorSelect"
              value={formData.coordinatorEmail}
              onChange={handleFacultyChange}
              className="form-control"
              required
            >
              <option value="">-- Select Faculty Member --</option>
              {faculties.map((fac) => (
                <option key={fac._id} value={fac.email}>
                  {fac.name} ({fac.email}) - {fac.role.toUpperCase()}
                </option>
              ))}
            </select>
            {formData.coordinatorName && (
              <p style={{ fontSize: '0.75rem', color: 'var(--text-muted)', marginTop: '0.5rem' }}>
                Selected: <strong>{formData.coordinatorName}</strong> ({formData.coordinatorEmail})
              </p>
            )}
          </div>

          <div className="form-group">
            <label htmlFor="meetingSchedule">Meeting Schedule (Day & Time) *</label>
            <input
              type="text"
              id="meetingSchedule"
              name="meetingSchedule"
              value={formData.meetingSchedule}
              onChange={onChange}
              className="form-control"
              placeholder="e.g. Every Wednesday at 4:30 PM"
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="image">Club Image Banner URL</label>
            <input
              type="url"
              id="image"
              name="image"
              value={formData.image}
              onChange={onChange}
              className="form-control"
              placeholder="https://images.unsplash.com/..."
            />
          </div>

          <div className="form-group" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginTop: '1.5rem' }}>
            <input
              type="checkbox"
              id="isActive"
              name="isActive"
              checked={formData.isActive}
              onChange={onChange}
              style={{ width: '1.25rem', height: '1.25rem', cursor: 'pointer' }}
            />
            <label htmlFor="isActive" style={{ margin: 0, cursor: 'pointer', fontWeight: 600 }}>
              Active and Open for Enrollment
            </label>
          </div>

          <div style={{ display: 'flex', gap: '1rem', justifyContent: 'flex-end', marginTop: '2.5rem' }}>
            <Link to="/admin/clubs" className="btn btn-secondary">
              Cancel
            </Link>
            <button type="submit" className="btn btn-primary" disabled={loading}>
              <Save size={16} /> {loading ? 'Saving...' : 'Save Club Profile'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default ClubForm;
