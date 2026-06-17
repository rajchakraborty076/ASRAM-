import React, { useEffect, useState } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { api } from '../../utils/api';
import { ArrowLeft, Save, FileText } from 'lucide-react';

const NoticeForm = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const isEdit = !!id;

  const [formData, setFormData] = useState({
    title: '',
    description: '',
    category: 'General',
    priority: 'medium',
    expiryDate: '',
    isActive: true,
  });

  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  useEffect(() => {
    if (isEdit) {
      const fetchNotice = async () => {
        setLoading(true);
        try {
          const res = await api.get(`/notices/${id}`);
          if (res.success) {
            const noticeData = res.data;
            // Format expiryDate to yyyy-MM-dd for HTML input
            if (noticeData.expiryDate) {
              noticeData.expiryDate = new Date(noticeData.expiryDate).toISOString().split('T')[0];
            }
            setFormData(noticeData);
          }
        } catch (err) {
          setErrorMsg(err.message || 'Failed to load notice details');
        } finally {
          setLoading(false);
        }
      };
      fetchNotice();
    }
  }, [id, isEdit]);

  const onChange = (e) => {
    const value = e.target.type === 'checkbox' ? e.target.checked : e.target.value;
    setFormData({ ...formData, [e.target.name]: value });
  };

  const onSubmit = async (e) => {
    e.preventDefault();
    setErrorMsg('');

    if (!formData.title || !formData.description || !formData.category) {
      setErrorMsg('Please enter all required fields');
      return;
    }

    setLoading(true);
    try {
      let res;
      // Handle empty expiryDate
      const payload = { ...formData };
      if (payload.expiryDate === '') {
        payload.expiryDate = null;
      }

      if (isEdit) {
        res = await api.put(`/notices/${id}`, payload);
      } else {
        res = await api.post('/notices', payload);
      }

      if (res.success) {
        navigate('/admin/notices');
      }
    } catch (err) {
      setErrorMsg(err.message || 'Failed to publish notice');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ maxWidth: '680px', margin: '0 auto' }}>
      {/* Back link */}
      <Link to="/admin/notices" style={{ display: 'inline-flex', alignItems: 'center', gap: '0.25rem', fontSize: '0.875rem', fontWeight: 600, color: 'var(--text-muted)', marginBottom: '1.5rem' }}>
        <ArrowLeft size={16} /> Back to Notices
      </Link>

      <div className="card" style={{ padding: '2.5rem' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '1.5rem', borderBottom: '1px solid var(--border-color)', paddingBottom: '1rem' }}>
          <FileText size={28} color="var(--primary-color)" />
          <h2 style={{ fontSize: '1.5rem', fontWeight: 800 }}>
            {isEdit ? 'Edit Announcement' : 'Publish New Notice'}
          </h2>
        </div>

        {errorMsg && (
          <div className="alert alert-danger" style={{ marginBottom: '1.5rem' }}>
            {errorMsg}
          </div>
        )}

        <form onSubmit={onSubmit}>
          <div className="form-group">
            <label htmlFor="title">Notice Title *</label>
            <input
              type="text"
              id="title"
              name="title"
              value={formData.title}
              onChange={onChange}
              className="form-control"
              placeholder="e.g. Schedule for Mid-Semester Exam"
              required
            />
          </div>

          <div className="grid-2">
            <div className="form-group">
              <label htmlFor="category">Category *</label>
              <select
                id="category"
                name="category"
                value={formData.category}
                onChange={onChange}
                className="form-control"
              >
                <option value="General">General</option>
                <option value="Academic">Academic</option>
                <option value="Club">Club</option>
                <option value="Sports">Sports</option>
              </select>
            </div>

            <div className="form-group">
              <label htmlFor="priority">Priority level *</label>
              <select
                id="priority"
                name="priority"
                value={formData.priority}
                onChange={onChange}
                className="form-control"
              >
                <option value="low">Low</option>
                <option value="medium">Medium</option>
                <option value="high">High</option>
              </select>
            </div>
          </div>

          <div className="form-group">
            <label htmlFor="description">Announcement Content *</label>
            <textarea
              id="description"
              name="description"
              rows={6}
              value={formData.description}
              onChange={onChange}
              className="form-control"
              placeholder="Write the complete notice description or official instructions here..."
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="expiryDate">Expiration Date (Optional)</label>
            <p style={{ fontSize: '0.75rem', color: 'var(--text-muted)', marginBottom: '0.5rem' }}>
              Notice will be archived from student boards after this date. Leave blank for no expiry.
            </p>
            <input
              type="date"
              id="expiryDate"
              name="expiryDate"
              value={formData.expiryDate}
              onChange={onChange}
              className="form-control"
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
              Publish immediately (Active status)
            </label>
          </div>

          <div style={{ display: 'flex', gap: '1rem', justifyContent: 'flex-end', marginTop: '2.5rem' }}>
            <Link to="/admin/notices" className="btn btn-secondary">
              Cancel
            </Link>
            <button type="submit" className="btn btn-primary" disabled={loading}>
              <Save size={16} /> {loading ? 'Saving...' : 'Save & Publish Notice'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default NoticeForm;
