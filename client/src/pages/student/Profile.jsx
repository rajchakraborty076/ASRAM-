import React, { useContext, useState } from 'react';
import { AuthContext } from '../../context/AuthContext';
import { api } from '../../utils/api';
import { User, Mail, Hash, BookOpen, Phone, Calendar, ShieldCheck, Image, Save } from 'lucide-react';

const Profile = () => {
  const { user, updateUser } = useContext(AuthContext);
  const [name, setName] = useState(user?.name || '');
  const [phone, setPhone] = useState(user?.phone || '');
  const [profilePicture, setProfilePicture] = useState(user?.profilePicture || '');
  const [loading, setLoading] = useState(false);
  const [successMsg, setSuccessMsg] = useState('');
  const [errorMsg, setErrorMsg] = useState('');

  const handleUpdate = async (e) => {
    e.preventDefault();
    setLoading(true);
    setSuccessMsg('');
    setErrorMsg('');
    try {
      const res = await api.put('/auth/updatedetails', {
        name,
        phone,
        profilePicture
      });
      if (res.success) {
        setSuccessMsg('Profile updated successfully!');
        updateUser(res.data);
      } else {
        setErrorMsg(res.message || 'Failed to update profile');
      }
    } catch (err) {
      setErrorMsg(err.message || 'Failed to update profile');
    } finally {
      setLoading(false);
    }
  };

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (!file) return;

    if (file.size > 250 * 1024) {
      setErrorMsg('File size must be under 250KB.');
      setSuccessMsg('');
      e.target.value = null; // Clear input
      return;
    }

    setErrorMsg('');
    const reader = new FileReader();
    reader.onloadend = () => {
      setProfilePicture(reader.result); // Base64 Data URL
    };
    reader.readAsDataURL(file);
  };

  return (
    <div style={{ maxWidth: '1000px', margin: '0 auto' }}>
      
      {/* Header */}
      <div style={{ marginBottom: '2rem' }}>
        <h1 style={{ fontSize: '1.75rem', fontWeight: 800, color: 'var(--navy-dark)' }}>
          My Account Settings
        </h1>
        <p style={{ color: 'var(--text-muted)' }}>
          Manage your personal details and avatar image.
        </p>
      </div>

      {successMsg && <div className="alert alert-success">{successMsg}</div>}
      {errorMsg && <div className="alert alert-danger">{errorMsg}</div>}

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '2rem' }} className="grid-2">
        
        {/* Left Side: Profile Preview Card */}
        <div className="card" style={{ padding: '2rem', display: 'flex', flexDirection: 'column', height: 'fit-content' }}>
          <div style={{ display: 'flex', gap: '1.5rem', alignItems: 'center', marginBottom: '2rem', flexWrap: 'wrap' }}>
            <div style={{
              width: '5rem',
              height: '5rem',
              borderRadius: '50%',
              overflow: 'hidden',
              backgroundColor: 'var(--primary-color)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              border: '3px solid var(--primary-color)'
            }}>
              {user?.profilePicture ? (
                <img 
                  src={user.profilePicture} 
                  alt="Avatar Preview" 
                  style={{ width: '100%', height: '100%', objectFit: 'cover' }} 
                />
              ) : (
                <span style={{ fontSize: '2.25rem', fontWeight: 800, color: 'var(--navy-dark)' }}>
                  {user?.name ? user.name[0] : 'U'}
                </span>
              )}
            </div>
            <div>
              <h2 style={{ fontSize: '1.5rem', fontWeight: 800, color: 'var(--navy-dark)' }}>{user?.name}</h2>
              <span className="badge badge-info" style={{ marginTop: '0.25rem' }}>
                {user?.role}
              </span>
            </div>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem', borderTop: '1px solid var(--border-color)', paddingTop: '1.5rem' }}>
            <div style={{ display: 'flex', gap: '1rem', alignItems: 'flex-start' }}>
              <Mail size={18} color="var(--navy-dark)" style={{ marginTop: '0.25rem' }} />
              <div>
                <strong style={{ display: 'block', fontSize: '0.75rem', color: 'var(--text-muted)', textTransform: 'uppercase' }}>Email Address</strong>
                <span style={{ fontSize: '1rem' }}>{user?.email}</span>
              </div>
            </div>

            {user?.role === 'student' && (
              <>
                <div style={{ display: 'flex', gap: '1rem', alignItems: 'flex-start' }}>
                  <Hash size={18} color="var(--navy-dark)" style={{ marginTop: '0.25rem' }} />
                  <div>
                    <strong style={{ display: 'block', fontSize: '0.75rem', color: 'var(--text-muted)', textTransform: 'uppercase' }}>University Roll Number</strong>
                    <span style={{ fontSize: '1rem', fontFamily: 'monospace', fontWeight: 600 }}>
                      {user?.rollNumber || 'Not assigned'}
                    </span>
                  </div>
                </div>

                <div style={{ display: 'flex', gap: '1rem', alignItems: 'flex-start' }}>
                  <BookOpen size={18} color="var(--navy-dark)" style={{ marginTop: '0.25rem' }} />
                  <div>
                    <strong style={{ display: 'block', fontSize: '0.75rem', color: 'var(--text-muted)', textTransform: 'uppercase' }}>Department / Branch</strong>
                    <span style={{ fontSize: '1rem' }}>{user?.department || 'Not assigned'}</span>
                  </div>
                </div>
              </>
            )}

            <div style={{ display: 'flex', gap: '1rem', alignItems: 'flex-start' }}>
              <Phone size={18} color="var(--navy-dark)" style={{ marginTop: '0.25rem' }} />
              <div>
                <strong style={{ display: 'block', fontSize: '0.75rem', color: 'var(--text-muted)', textTransform: 'uppercase' }}>Contact Number</strong>
                <span style={{ fontSize: '1rem' }}>{user?.phone || 'Not provided'}</span>
              </div>
            </div>

            <div style={{ display: 'flex', gap: '1rem', alignItems: 'flex-start' }}>
              <Calendar size={18} color="var(--navy-dark)" style={{ marginTop: '0.25rem' }} />
              <div>
                <strong style={{ display: 'block', fontSize: '0.75rem', color: 'var(--text-muted)', textTransform: 'uppercase' }}>Registration Date</strong>
                <span style={{ fontSize: '1rem' }}>
                  {user?.createdAt ? new Date(user.createdAt).toLocaleDateString() : 'N/A'}
                </span>
              </div>
            </div>
          </div>

          <div style={{
            display: 'flex',
            alignItems: 'center',
            gap: '0.5rem',
            marginTop: '2rem',
            padding: '0.75rem 1rem',
            borderRadius: 'var(--radius-md)',
            backgroundColor: 'var(--success-light)',
            color: 'var(--success-color)',
            fontSize: '0.8125rem',
            fontWeight: 700,
            border: '1px solid #a7f3d0',
            justifyContent: 'center'
          }}>
            <ShieldCheck size={16} /> Verified Active {user?.role.toUpperCase()} Account
          </div>
        </div>

        {/* Right Side: Edit Form */}
        <div className="card" style={{ padding: '2rem' }}>
          <h3 style={{ fontSize: '1.25rem', fontWeight: 800, marginBottom: '1.5rem', color: 'var(--navy-dark)' }}>
            Update Details
          </h3>
          <form onSubmit={handleUpdate}>
            <div className="form-group">
              <label htmlFor="profileName">Full Name</label>
              <div style={{ position: 'relative' }}>
                <User size={16} color="var(--text-muted)" style={{ position: 'absolute', left: '1rem', top: '50%', transform: 'translateY(-50%)' }} />
                <input
                  type="text"
                  id="profileName"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="form-control"
                  style={{ paddingLeft: '2.5rem' }}
                  required
                />
              </div>
            </div>

            <div className="form-group" style={{ border: '1px dashed var(--border-color)', borderRadius: 'var(--radius-md)', padding: '1.25rem', backgroundColor: 'var(--bg-color)' }}>
              <label style={{ marginBottom: '0.75rem', display: 'block' }}>Profile Picture (Choose Upload or URL)</label>
              
              {/* Option 1: File Upload */}
              <div style={{ marginBottom: '1rem' }}>
                <span style={{ fontSize: '0.75rem', fontWeight: 700, color: 'var(--text-muted)', display: 'block', marginBottom: '0.5rem', textTransform: 'uppercase' }}>Upload Image File</span>
                <input
                  type="file"
                  accept="image/*"
                  onChange={handleFileChange}
                  style={{ fontSize: '0.8125rem', width: '100%' }}
                />
                <span style={{ fontSize: '0.7rem', color: 'var(--text-muted)', display: 'block', marginTop: '0.35rem' }}>
                  Supported formats: JPG, PNG, WebP. Max size: <strong>250KB</strong>.
                </span>
              </div>

              {/* OR divider */}
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '1rem' }}>
                <div style={{ flex: 1, height: '1px', backgroundColor: 'var(--border-color)' }}></div>
                <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)', fontWeight: 700 }}>OR</span>
                <div style={{ flex: 1, height: '1px', backgroundColor: 'var(--border-color)' }}></div>
              </div>

              {/* Option 2: Image URL */}
              <div>
                <span style={{ fontSize: '0.75rem', fontWeight: 700, color: 'var(--text-muted)', display: 'block', marginBottom: '0.5rem', textTransform: 'uppercase' }}>Image URL</span>
                <div style={{ position: 'relative' }}>
                  <Image size={16} color="var(--text-muted)" style={{ position: 'absolute', left: '1rem', top: '50%', transform: 'translateY(-50%)' }} />
                  <input
                    type="url"
                    placeholder="https://images.unsplash.com/..."
                    value={profilePicture}
                    onChange={(e) => setProfilePicture(e.target.value)}
                    className="form-control"
                    style={{ paddingLeft: '2.5rem' }}
                  />
                </div>
              </div>
            </div>

            <div className="form-group">
              <label htmlFor="profilePhone">Phone Number</label>
              <div style={{ position: 'relative' }}>
                <Phone size={16} color="var(--text-muted)" style={{ position: 'absolute', left: '1rem', top: '50%', transform: 'translateY(-50%)' }} />
                <input
                  type="tel"
                  id="profilePhone"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  className="form-control"
                  style={{ paddingLeft: '2.5rem' }}
                />
              </div>
            </div>

            <button type="submit" disabled={loading} className="btn btn-gold btn-full" style={{ marginTop: '1rem' }}>
              <Save size={16} /> {loading ? 'Saving Changes...' : 'Save Changes'}
            </button>
          </form>
        </div>

      </div>
    </div>
  );
};

export default Profile;
