import React, { useEffect, useState } from 'react';
import { api } from '../../utils/api';
import { Search, ShieldAlert, Trash2, Plus, X, Save } from 'lucide-react';

const ManageUsers = () => {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  
  // Filters
  const [search, setSearch] = useState('');
  const [roleFilter, setRoleFilter] = useState('');
  const [statusFilter, setStatusFilter] = useState('');

  // User Creation Modal State
  const [showModal, setShowModal] = useState(false);
  const [newUser, setNewUser] = useState({
    name: '',
    email: '',
    password: '',
    role: 'student',
    rollNumber: '',
    department: 'Computer Science and Engineering',
    phone: '',
    profilePicture: '',
  });
  const [modalError, setModalError] = useState('');
  const [modalSubmitting, setModalSubmitting] = useState(false);

  const fetchUsers = async () => {
    setLoading(true);
    try {
      let url = '/users';
      const params = [];
      if (search) params.push(`search=${encodeURIComponent(search)}`);
      if (roleFilter) params.push(`role=${encodeURIComponent(roleFilter)}`);
      if (statusFilter) params.push(`status=${encodeURIComponent(statusFilter)}`);
      
      if (params.length > 0) {
        url += `?${params.join('&')}`;
      }

      const res = await api.get(url);
      if (res.success) {
        setUsers(res.data);
      }
    } catch (err) {
      setError(err.message || 'Failed to fetch users list');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchUsers();
  }, [roleFilter, statusFilter]);

  const onSearchSubmit = (e) => {
    e.preventDefault();
    fetchUsers();
  };

  const toggleStatus = async (user) => {
    const newStatus = user.status === 'active' ? 'inactive' : 'active';
    try {
      const res = await api.put(`/users/${user._id}`, { status: newStatus });
      if (res.success) {
        setUsers(users.map((u) => (u._id === user._id ? { ...u, status: newStatus } : u)));
      }
    } catch (err) {
      alert(err.message || 'Failed to update user status');
    }
  };

  const changeRole = async (user, newRole) => {
    try {
      const res = await api.put(`/users/${user._id}`, { role: newRole });
      if (res.success) {
        setUsers(users.map((u) => (u._id === user._id ? { ...u, role: newRole } : u)));
      }
    } catch (err) {
      alert(err.message || 'Failed to update user role');
    }
  };

  const deleteUser = async (id) => {
    if (!window.confirm('Are you sure you want to delete this user? This cannot be undone.')) return;
    try {
      const res = await api.delete(`/users/${id}`);
      if (res.success) {
        setUsers(users.filter((u) => u._id !== id));
      }
    } catch (err) {
      alert(err.message || 'Failed to delete user');
    }
  };

  // Handle New User Form input changes
  const onFormChange = (e) => {
    setNewUser({ ...newUser, [e.target.name]: e.target.value });
  };

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (!file) return;

    if (file.size > 250 * 1024) {
      setModalError('File size must be under 250KB.');
      e.target.value = null; // Clear input
      return;
    }

    setModalError('');
    const reader = new FileReader();
    reader.onloadend = () => {
      setNewUser({ ...newUser, profilePicture: reader.result }); // Base64 Data URL
    };
    reader.readAsDataURL(file);
  };

  // Handle User Creation Submit
  const handleCreateUserSubmit = async (e) => {
    e.preventDefault();
    setModalError('');

    if (!newUser.name || !newUser.email || !newUser.password) {
      setModalError('Please fill in all required fields (Name, Email, Password)');
      return;
    }

    if (!newUser.email.endsWith('@asram.edu')) {
      setModalError('User email must end with @asram.edu');
      return;
    }

    if (newUser.password.length < 6) {
      setModalError('Password must be at least 6 characters long');
      return;
    }

    setModalSubmitting(true);
    try {
      const res = await api.post('/users', newUser);
      if (res.success) {
        setShowModal(false);
        // Reset state
        setNewUser({
          name: '',
          email: '',
          password: '',
          role: 'student',
          rollNumber: '',
          department: 'Computer Science and Engineering',
          phone: '',
          profilePicture: '',
        });
        fetchUsers();
      }
    } catch (err) {
      setModalError(err.message || 'Failed to register new user.');
    } finally {
      setModalSubmitting(false);
    }
  };

  return (
    <div>
      {/* Header with User Creation trigger */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem', flexWrap: 'wrap', gap: '1rem' }}>
        <div>
          <h1 style={{ fontSize: '1.75rem', fontWeight: 800, color: 'var(--primary-color)' }}>
            Manage Users
          </h1>
          <p style={{ color: 'var(--text-muted)' }}>
            Manage credentials, update roles, toggle active status, and moderate student accounts.
          </p>
        </div>
        <button onClick={() => setShowModal(true)} className="btn btn-primary">
          <Plus size={18} /> Add New User
        </button>
      </div>

      {/* Filter panel */}
      <div className="card" style={{ padding: '1.25rem', marginBottom: '2rem' }}>
        <form onSubmit={onSearchSubmit} style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
          
          <div style={{ flex: 1, position: 'relative', minWidth: '240px' }}>
            <Search size={16} color="var(--text-light)" style={{ position: 'absolute', left: '1rem', top: '50%', transform: 'translateY(-50%)' }} />
            <input
              type="text"
              placeholder="Search by name, email, roll number..."
              className="form-control"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              style={{ paddingLeft: '2.5rem' }}
            />
          </div>

          <div style={{ width: '160px' }}>
            <select
              className="form-control"
              value={roleFilter}
              onChange={(e) => setRoleFilter(e.target.value)}
            >
              <option value="">All Roles</option>
              <option value="student">Student</option>
              <option value="faculty">Faculty</option>
              <option value="admin">Admin</option>
            </select>
          </div>

          <div style={{ width: '160px' }}>
            <select
              className="form-control"
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
            >
              <option value="">All Statuses</option>
              <option value="active">Active</option>
              <option value="inactive">Inactive</option>
            </select>
          </div>

          <button type="submit" className="btn btn-primary">
            Search
          </button>
        </form>
      </div>

      {/* Grid or Table */}
      {loading ? (
        <div style={{ textAlign: 'center', padding: '3rem', color: 'var(--text-muted)' }}>
          Loading users registry...
        </div>
      ) : error ? (
        <div className="alert alert-danger">{error}</div>
      ) : users.length === 0 ? (
        <div className="card" style={{ textAlign: 'center', padding: '4rem', color: 'var(--text-muted)' }}>
          <ShieldAlert size={48} color="var(--text-light)" style={{ margin: '0 auto 1rem auto' }} />
          <h3 style={{ fontSize: '1.25rem', fontWeight: 700, marginBottom: '0.5rem' }}>No Users Registered</h3>
          <p>No user accounts matched the given search filters.</p>
        </div>
      ) : (
        <div className="table-container">
          <table>
            <thead>
              <tr>
                <th>User Identity</th>
                <th>Academic Info</th>
                <th>Role</th>
                <th>Status</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {users.map((u) => (
                <tr key={u._id}>
                  <td>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                      <div style={{
                        width: '2.25rem',
                        height: '2.25rem',
                        borderRadius: '50%',
                        overflow: 'hidden',
                        backgroundColor: 'var(--primary-color)',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        border: '1.5px solid var(--primary-color)',
                        flexShrink: 0
                      }}>
                        {u.profilePicture ? (
                          <img 
                            src={u.profilePicture} 
                            alt="avatar" 
                            style={{ width: '100%', height: '100%', objectFit: 'cover' }} 
                          />
                        ) : (
                          <span style={{ fontSize: '1rem', fontWeight: 700, color: 'var(--navy-dark)' }}>
                            {u.name ? u.name[0] : 'U'}
                          </span>
                        )}
                      </div>
                      <div>
                        <div style={{ fontWeight: 700, color: 'var(--text-main)' }}>{u.name}</div>
                        <div style={{ fontSize: '0.8125rem', color: 'var(--text-muted)' }}>{u.email}</div>
                        <div style={{ fontSize: '0.8125rem', color: 'var(--text-muted)' }}>📞 {u.phone || 'N/A'}</div>
                      </div>
                    </div>
                  </td>
                  <td>
                    <div>Roll No: <strong>{u.rollNumber || 'N/A'}</strong></div>
                    <div style={{ fontSize: '0.8125rem', color: 'var(--text-muted)' }}>Dept: {u.department || 'N/A'}</div>
                  </td>
                  <td>
                    <select
                      className="form-control"
                      value={u.role}
                      onChange={(e) => changeRole(u, e.target.value)}
                      style={{ padding: '0.25rem 0.5rem', height: '2rem', fontSize: '0.8125rem', width: '100px' }}
                    >
                      <option value="student">Student</option>
                      <option value="faculty">Faculty</option>
                      <option value="admin">Admin</option>
                    </select>
                  </td>
                  <td>
                    <button
                      onClick={() => toggleStatus(u)}
                      className={`badge ${u.status === 'active' ? 'badge-approved' : 'badge-rejected'}`}
                      style={{ border: 'none', cursor: 'pointer', outline: 'none' }}
                      title="Click to toggle status"
                    >
                      {u.status}
                    </button>
                  </td>
                  <td>
                    <button
                      onClick={() => deleteUser(u._id)}
                      className="btn btn-danger btn-sm"
                      style={{ padding: '0.5rem' }}
                      title="Delete user"
                    >
                      <Trash2 size={14} />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {/* User Creation Modal */}
      {showModal && (
        <div style={{
          position: 'fixed',
          top: 0,
          left: 0,
          width: '100%',
          height: '100%',
          backgroundColor: 'rgba(15, 23, 42, 0.6)',
          backdropFilter: 'blur(4px)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          zIndex: 1000
        }}>
          <div className="card" style={{ width: '100%', maxWidth: '560px', padding: '2rem', position: 'relative' }}>
            
            {/* Close button */}
            <button 
              onClick={() => setShowModal(false)}
              style={{
                position: 'absolute',
                top: '1.25rem',
                right: '1.25rem',
                background: 'none',
                border: 'none',
                color: 'var(--text-muted)',
                cursor: 'pointer'
              }}
            >
              <X size={20} />
            </button>

            <h3 style={{ fontSize: '1.25rem', fontWeight: 800, marginBottom: '1.5rem', borderBottom: '1px solid var(--border-color)', paddingBottom: '0.5rem' }}>
              Create New User Account
            </h3>

            {modalError && (
              <div className="alert alert-danger" style={{ padding: '0.75rem', fontSize: '0.8125rem' }}>
                {modalError}
              </div>
            )}

            <form onSubmit={handleCreateUserSubmit}>
              <div className="grid-2">
                <div className="form-group">
                  <label htmlFor="name">Full Name *</label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={newUser.name}
                    onChange={onFormChange}
                    className="form-control"
                    placeholder="Rahul Sen"
                    required
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="email">Email Address *</label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={newUser.email}
                    onChange={onFormChange}
                    className="form-control"
                    placeholder="name@asram.edu"
                    required
                  />
                </div>
              </div>

              <div className="grid-2">
                <div className="form-group">
                  <label htmlFor="password">Password *</label>
                  <input
                    type="password"
                    id="password"
                    name="password"
                    value={newUser.password}
                    onChange={onFormChange}
                    className="form-control"
                    placeholder="min. 6 characters"
                    required
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="role">User Role *</label>
                  <select
                    id="role"
                    name="role"
                    value={newUser.role}
                    onChange={onFormChange}
                    className="form-control"
                  >
                    <option value="student">Student</option>
                    <option value="faculty">Faculty</option>
                    <option value="admin">Admin</option>
                  </select>
                </div>
              </div>

              <div className="grid-2">
                <div className="form-group">
                  <label htmlFor="rollNumber">Roll / Employee Number</label>
                  <input
                    type="text"
                    id="rollNumber"
                    name="rollNumber"
                    value={newUser.rollNumber}
                    onChange={onFormChange}
                    className="form-control"
                    placeholder="e.g. 10900122054"
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="department">Department</label>
                  <select
                    id="department"
                    name="department"
                    value={newUser.department}
                    onChange={onFormChange}
                    className="form-control"
                  >
                    <option value="Computer Science and Engineering">CSE</option>
                    <option value="Information Technology">IT</option>
                    <option value="Electronics and Communication">ECE</option>
                    <option value="Electrical Engineering">EE</option>
                    <option value="Mechanical Engineering">ME</option>
                    <option value="Civil Engineering">CE</option>
                  </select>
                </div>
              </div>

              <div className="form-group">
                <label htmlFor="phone">Phone Number</label>
                <input
                  type="text"
                  id="phone"
                  name="phone"
                  value={newUser.phone}
                  onChange={onFormChange}
                  className="form-control"
                  placeholder="e.g. 9876543210"
                />
              </div>

              <div className="form-group" style={{ border: '1px dashed var(--border-color)', borderRadius: 'var(--radius-md)', padding: '1rem', backgroundColor: 'var(--bg-color)', marginBottom: '1.25rem' }}>
                <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: 600 }}>Profile Picture (Choose Upload or URL)</label>
                
                <div style={{ display: 'flex', gap: '1rem', flexDirection: 'column' }}>
                  <div>
                    <span style={{ fontSize: '0.75rem', fontWeight: 700, color: 'var(--text-muted)', display: 'block', marginBottom: '0.25rem' }}>UPLOAD FILE</span>
                    <input
                      type="file"
                      accept="image/*"
                      onChange={handleFileChange}
                      style={{ fontSize: '0.75rem' }}
                    />
                    <span style={{ fontSize: '0.65rem', color: 'var(--text-muted)', display: 'block', marginTop: '0.15rem' }}>Max size: 250KB</span>
                  </div>
                  
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                    <div style={{ flex: 1, height: '1px', backgroundColor: 'var(--border-color)' }}></div>
                    <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)', fontWeight: 700 }}>OR</span>
                    <div style={{ flex: 1, height: '1px', backgroundColor: 'var(--border-color)' }}></div>
                  </div>

                  <div>
                    <span style={{ fontSize: '0.75rem', fontWeight: 700, color: 'var(--text-muted)', display: 'block', marginBottom: '0.25rem' }}>URL LINK</span>
                    <input
                      type="url"
                      name="profilePicture"
                      value={newUser.profilePicture || ''}
                      onChange={onFormChange}
                      className="form-control"
                      placeholder="https://example.com/avatar.jpg"
                      style={{ padding: '0.5rem 0.75rem', fontSize: '0.8125rem' }}
                    />
                  </div>
                </div>
              </div>

              <div style={{ display: 'flex', gap: '1rem', justifyContent: 'flex-end', marginTop: '2rem' }}>
                <button type="button" onClick={() => setShowModal(false)} className="btn btn-secondary" disabled={modalSubmitting}>
                  Cancel
                </button>
                <button type="submit" className="btn btn-primary" disabled={modalSubmitting}>
                  <Save size={16} /> {modalSubmitting ? 'Registering...' : 'Create User'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

    </div>
  );
};

export default ManageUsers;
