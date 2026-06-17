import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { api } from '../../utils/api';
import { Landmark, Phone, Clock, MapPin, User, ArrowLeft, ShieldAlert } from 'lucide-react';

const FacilityDetail = () => {
  const { id } = useParams();
  const [facility, setFacility] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchFacility = async () => {
      try {
        const res = await api.get(`/facilities/${id}`);
        if (res.success) {
          setFacility(res.data);
        }
      } catch (err) {
        setError(err.message || 'Failed to load facility guidelines.');
      } finally {
        setLoading(false);
      }
    };
    fetchFacility();
  }, [id]);

  if (loading) return <div style={{ textAlign: 'center', padding: '3rem' }}>Loading facility details...</div>;
  if (error) return <div className="alert alert-danger">{error}</div>;
  if (!facility) return <div className="card">Facility not found.</div>;

  return (
    <div>
      {/* Back link */}
      <Link to="/student/facilities" style={{ display: 'inline-flex', alignItems: 'center', gap: '0.25rem', fontSize: '0.875rem', fontWeight: 600, color: 'var(--text-muted)', marginBottom: '1.5rem' }}>
        <ArrowLeft size={16} /> Back to Facilities
      </Link>

      <div className="grid-3" style={{ gridTemplateColumns: '2fr 1fr', gap: '2rem', alignItems: 'start' }}>
        
        {/* Left Column: Guidelines & Description */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
          
          <div className="card" style={{ padding: 0, overflow: 'hidden' }}>
            {/* Image Banner */}
            <div style={{ height: '320px', backgroundColor: 'var(--primary-color)', overflow: 'hidden', position: 'relative' }}>
              {facility.image ? (
                <img src={facility.image} alt={facility.name} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
              ) : (
                <div style={{ width: '100%', height: '100%', display: 'flex', alignItems: 'center', justify: 'center', color: '#ffffff' }}>
                  <Landmark size={64} />
                </div>
              )}
            </div>

            <div style={{ padding: '2.5rem' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '1rem', marginBottom: '1.5rem' }}>
                <h1 style={{ fontSize: '2rem', fontWeight: 800, color: 'var(--primary-color)' }}>
                  {facility.name}
                </h1>
                <span className={`badge ${facility.isAvailable ? 'badge-approved' : 'badge-rejected'}`} style={{ padding: '0.5rem 1rem', fontSize: '0.875rem' }}>
                  {facility.isAvailable ? 'Available' : 'Unavailable'}
                </span>
              </div>

              <h3 style={{ fontSize: '1.25rem', fontWeight: 700, marginBottom: '0.75rem', borderBottom: '1px solid var(--border-color)', paddingBottom: '0.5rem' }}>
                Description
              </h3>
              <p style={{ color: 'var(--text-main)', fontSize: '1rem', lineHeight: 1.6, marginBottom: '2.5rem' }}>
                {facility.description}
              </p>

              {/* Step by Step Guidelines */}
              <h3 style={{ fontSize: '1.25rem', fontWeight: 700, marginBottom: '1rem', display: 'flex', alignItems: 'center', gap: '0.5rem', borderBottom: '1px solid var(--border-color)', paddingBottom: '0.5rem' }}>
                <ShieldAlert size={20} color="var(--primary-color)" /> Access Guidelines & Code of Conduct
              </h3>

              {facility.guidelines?.length === 0 ? (
                <p style={{ color: 'var(--text-muted)', fontStyle: 'italic' }}>
                  No guidelines are specified for this facility. Please consult the coordinator.
                </p>
              ) : (
                <ol style={{ paddingLeft: '1.25rem', display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                  {facility.guidelines.map((step, index) => (
                    <li key={index} style={{ color: 'var(--text-main)', fontSize: '0.95rem', lineHeight: 1.5 }}>
                      {step}
                    </li>
                  ))}
                </ol>
              )}
            </div>

          </div>
        </div>

        {/* Right Column: Info block */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
          
          <div className="card" style={{ padding: '1.75rem' }}>
            <h4 style={{ fontSize: '1.125rem', fontWeight: 800, marginBottom: '1.25rem', borderBottom: '1px solid var(--border-color)', paddingBottom: '0.5rem' }}>
              Facility Details
            </h4>
            
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem', fontSize: '0.875rem' }}>
              <div style={{ display: 'flex', gap: '0.75rem' }}>
                <MapPin size={18} color="var(--primary-color)" style={{ flexShrink: 0 }} />
                <div>
                  <strong style={{ display: 'block', color: 'var(--text-muted)', fontSize: '0.75rem', textTransform: 'uppercase' }}>Location</strong>
                  <span>{facility.location}</span>
                </div>
              </div>

              <div style={{ display: 'flex', gap: '0.75rem' }}>
                <Clock size={18} color="var(--primary-color)" style={{ flexShrink: 0 }} />
                <div>
                  <strong style={{ display: 'block', color: 'var(--text-muted)', fontSize: '0.75rem', textTransform: 'uppercase' }}>Opening Hours</strong>
                  <span>{facility.openingHours}</span>
                </div>
              </div>

              <div style={{ display: 'flex', gap: '0.75rem' }}>
                <User size={18} color="var(--primary-color)" style={{ flexShrink: 0 }} />
                <div>
                  <strong style={{ display: 'block', color: 'var(--text-muted)', fontSize: '0.75rem', textTransform: 'uppercase' }}>Contact Person</strong>
                  <span>{facility.contactPerson}</span>
                </div>
              </div>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
};

export default FacilityDetail;
