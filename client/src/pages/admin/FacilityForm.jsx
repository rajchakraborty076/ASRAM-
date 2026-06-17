import React, { useEffect, useState } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { api } from '../../utils/api';
import { ArrowLeft, Save, Landmark } from 'lucide-react';

const FacilityForm = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const isEdit = !!id;

  const [formData, setFormData] = useState({
    name: '',
    type: 'Library',
    description: '',
    location: '',
    openingHours: '',
    contactPerson: '',
    guidelinesText: '', // We will parse guidelines array from this multiline text
    image: '',
    isAvailable: true,
  });

  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  useEffect(() => {
    if (isEdit) {
      const fetchFacility = async () => {
        setLoading(true);
        try {
          const res = await api.get(`/facilities/${id}`);
          if (res.success) {
            const data = res.data;
            // join guidelines array by newline for textarea editing
            const guidelinesText = data.guidelines ? data.guidelines.join('\n') : '';
            setFormData({
              ...data,
              guidelinesText,
            });
          }
        } catch (err) {
          setErrorMsg(err.message || 'Failed to load facility info');
        } finally {
          setLoading(false);
        }
      };
      fetchFacility();
    }
  }, [id, isEdit]);

  const onChange = (e) => {
    const value = e.target.type === 'checkbox' ? e.target.checked : e.target.value;
    setFormData({ ...formData, [e.target.name]: value });
  };

  const onSubmit = async (e) => {
    e.preventDefault();
    setErrorMsg('');

    if (!formData.name || !formData.description || !formData.location || !formData.openingHours || !formData.contactPerson) {
      setErrorMsg('Please fill in all required fields');
      return;
    }

    setLoading(true);
    try {
      // Split guidelinesText by newlines to form the guidelines array, filtering out empty lines
      const guidelines = formData.guidelinesText
        ? formData.guidelinesText.split('\n').map((line) => line.trim()).filter((line) => line.length > 0)
        : [];

      const payload = {
        name: formData.name,
        type: formData.type,
        description: formData.description,
        location: formData.location,
        openingHours: formData.openingHours,
        contactPerson: formData.contactPerson,
        guidelines,
        image: formData.image,
        isAvailable: formData.isAvailable,
      };

      let res;
      if (isEdit) {
        res = await api.put(`/facilities/${id}`, payload);
      } else {
        res = await api.post('/facilities', payload);
      }

      if (res.success) {
        navigate('/admin/facilities');
      }
    } catch (err) {
      setErrorMsg(err.message || 'Failed to save facility details');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ maxWidth: '680px', margin: '0 auto' }}>
      {/* Back button */}
      <Link to="/admin/facilities" style={{ display: 'inline-flex', alignItems: 'center', gap: '0.25rem', fontSize: '0.875rem', fontWeight: 600, color: 'var(--text-muted)', marginBottom: '1.5rem' }}>
        <ArrowLeft size={16} /> Back to Facilities
      </Link>

      <div className="card" style={{ padding: '2.5rem' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '1.5rem', borderBottom: '1px solid var(--border-color)', paddingBottom: '1rem' }}>
          <Landmark size={28} color="var(--primary-color)" />
          <h2 style={{ fontSize: '1.5rem', fontWeight: 800 }}>
            {isEdit ? 'Edit Facility details' : 'Add New Campus Facility'}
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
              <label htmlFor="name">Facility Name *</label>
              <input
                type="text"
                id="name"
                name="name"
                value={formData.name}
                onChange={onChange}
                className="form-control"
                placeholder="e.g. titans Gymnasium"
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="type">Facility Type *</label>
              <select
                id="type"
                name="type"
                value={formData.type}
                onChange={onChange}
                className="form-control"
              >
                <option value="Library">Library</option>
                <option value="Gym">Gym</option>
                <option value="Sports Complex">Sports Complex</option>
                <option value="Lab">Lab</option>
                <option value="Canteen">Canteen</option>
                <option value="Other">Other</option>
              </select>
            </div>
          </div>

          <div className="form-group">
            <label htmlFor="description">Facility Description *</label>
            <textarea
              id="description"
              name="description"
              rows={4}
              value={formData.description}
              onChange={onChange}
              className="form-control"
              placeholder="Detail what the facility houses and who it is open for..."
              required
            />
          </div>

          <div className="grid-2">
            <div className="form-group">
              <label htmlFor="location">Campus Location *</label>
              <input
                type="text"
                id="location"
                name="location"
                value={formData.location}
                onChange={onChange}
                className="form-control"
                placeholder="e.g. Student Center, Basement"
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="openingHours">Opening Hours *</label>
              <input
                type="text"
                id="openingHours"
                name="openingHours"
                value={formData.openingHours}
                onChange={onChange}
                className="form-control"
                placeholder="e.g. 6:00 AM - 9:00 PM (Daily)"
                required
              />
            </div>
          </div>

          <div className="grid-2">
            <div className="form-group">
              <label htmlFor="contactPerson">Contact Person *</label>
              <input
                type="text"
                id="contactPerson"
                name="contactPerson"
                value={formData.contactPerson}
                onChange={onChange}
                className="form-control"
                placeholder="e.g. Coach Ramesh Sen"
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="image">Facility Banner Image URL</label>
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
          </div>

          <div className="form-group">
            <label htmlFor="guidelinesText">Usage Guidelines (One rule per line)</label>
            <p style={{ fontSize: '0.75rem', color: 'var(--text-muted)', marginBottom: '0.5rem' }}>
              These will render as a numbered list of instructions on the student details page.
            </p>
            <textarea
              id="guidelinesText"
              name="guidelinesText"
              rows={5}
              value={formData.guidelinesText}
              onChange={onChange}
              className="form-control"
              placeholder="e.g.&#10;Sports shoes are mandatory.&#10;Wipe equipment after use.&#10;Deposit ID card at counter."
              style={{ fontFamily: 'var(--font-body)', fontSize: '0.875rem' }}
            />
          </div>

          <div className="form-group" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginTop: '1.5rem' }}>
            <input
              type="checkbox"
              id="isAvailable"
              name="isAvailable"
              checked={formData.isAvailable}
              onChange={onChange}
              style={{ width: '1.25rem', height: '1.25rem', cursor: 'pointer' }}
            />
            <label htmlFor="isAvailable" style={{ margin: 0, cursor: 'pointer', fontWeight: 600 }}>
              Facility is available for usage (Available status)
            </label>
          </div>

          <div style={{ display: 'flex', gap: '1rem', justifyContent: 'flex-end', marginTop: '2.5rem' }}>
            <Link to="/admin/facilities" className="btn btn-secondary">
              Cancel
            </Link>
            <button type="submit" className="btn btn-primary" disabled={loading}>
              <Save size={16} /> {loading ? 'Saving...' : 'Save Facility Profile'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default FacilityForm;
