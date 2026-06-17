import React, { useContext, useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';
import { api } from '../utils/api';
import Navbar from '../components/Navbar';
import { 
  Users, 
  UserSquare2, 
  BookOpen, 
  GraduationCap, 
  ChevronRight,
  Sparkles,
  X,
  FileSpreadsheet,
  Award,
  Globe,
  ArrowUpRight
} from 'lucide-react';

const Landing = () => {
  const { isAuthenticated, user } = useContext(AuthContext);
  const navigate = useNavigate();
  const [notices, setNotices] = useState([]);
  const [loading, setLoading] = useState(true);

  // Modal States
  const [showAdmissionsModal, setShowAdmissionsModal] = useState(false);
  const [showResultsModal, setShowResultsModal] = useState(false);

  useEffect(() => {
    const fetchNotices = async () => {
      try {
        const res = await api.get('/notices?isActive=true');
        if (res.success && res.data && res.data.length > 0) {
          setNotices(res.data.slice(0, 4));
        } else {
          // Fallback to reference notices from screenshot
          setNotices(getFallbackNotices());
        }
      } catch (err) {
        setNotices(getFallbackNotices());
      } finally {
        setLoading(false);
      }
    };
    fetchNotices();

    // Check if there is a hash in the URL on load (e.g. #academics)
    const hash = window.location.hash;
    if (hash) {
      const id = hash.replace('#', '');
      setTimeout(() => {
        const element = document.getElementById(id);
        if (element) {
          element.scrollIntoView({ behavior: 'smooth' });
        }
      }, 400);
    }
  }, []);

  const getFallbackNotices = () => [
    {
      _id: 'notice-1',
      title: 'Upcoming Mid-Term Examination Schedule',
      createdAt: new Date('2026-06-10T09:00:00Z'),
      category: 'Academic',
      priority: 'high',
      isNew: true,
      isImportant: false
    },
    {
      _id: 'notice-2',
      title: 'Fee Payment Deadline - Fall Semester',
      createdAt: new Date('2026-06-15T09:00:00Z'),
      category: 'Finance',
      priority: 'high',
      isNew: true,
      isImportant: true
    },
    {
      _id: 'notice-3',
      title: 'Campus Placement Drive for Final Year Students',
      createdAt: new Date('2026-06-20T09:00:00Z'),
      category: 'Placement',
      priority: 'high',
      isNew: true,
      isImportant: true
    },
    {
      _id: 'notice-4',
      title: 'Annual Cultural Fest registration',
      createdAt: new Date('2026-07-05T09:00:00Z'),
      category: 'Cultural',
      priority: 'medium',
      isNew: true,
      isImportant: true
    }
  ];

  const getMonthName = (dateStr) => {
    const date = new Date(dateStr);
    return date.toLocaleString('en-US', { month: 'short' }); // e.g. "June"
  };

  const getDayNumber = (dateStr) => {
    const date = new Date(dateStr);
    return date.getDate(); // e.g. 10
  };

  const handlePortalAccess = () => {
    if (isAuthenticated) {
      if (user.role === 'admin' || user.role === 'faculty') {
        navigate('/admin/dashboard');
      } else {
        navigate('/student/dashboard');
      }
    } else {
      navigate('/login');
    }
  };

  // Smooth scroll helper
  const scrollToSection = (id) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', minHeight: '100vh', backgroundColor: 'var(--bg-color)' }}>
      {/* Top Navbar */}
      <Navbar />

      {/* Main Content Layout */}
      <main style={{ flex: 1, padding: '2rem 1.5rem', maxWidth: '1200px', width: '100%', margin: '0 auto' }}>
        
        {/* Hero Section */}
        <section className="hero-premium">
          <div className="hero-content">
            <span style={{ 
              color: 'var(--primary-color)', 
              fontWeight: 700, 
              fontSize: '1rem', 
              letterSpacing: '0.15em', 
              textTransform: 'uppercase', 
              marginBottom: '0.5rem',
              display: 'inline-flex',
              alignItems: 'center',
              gap: '0.5rem'
            }}>
              <Sparkles size={16} /> Welcome To
            </span>
            
            <h1 className="hero-title-premium">
              ASRAM COLLEGE<br />INFORMATION HUB
            </h1>
            
            <p className="hero-subtitle-premium">
              Empowering Academic Excellence and Student Success.
            </p>

            <button onClick={handlePortalAccess} className="btn btn-gold" style={{ padding: '0.85rem 2.25rem', borderRadius: '9999px', fontSize: '0.95rem' }}>
              Explore Student Portal
            </button>

            <div className="quick-access-wrapper">
              <span className="quick-access-title">Quick Access</span>
              <div className="quick-access-grid">
                <button 
                  onClick={() => setShowAdmissionsModal(true)} 
                  className="btn btn-outline-gold btn-sm" 
                  style={{ minWidth: '100px', cursor: 'pointer' }}
                >
                  Admissions
                </button>
                <button 
                  onClick={() => scrollToSection('statistics')} 
                  className="btn btn-outline-gold btn-sm" 
                  style={{ minWidth: '100px', cursor: 'pointer' }}
                >
                  Academics
                </button>
                <button 
                  onClick={() => setShowResultsModal(true)} 
                  className="btn btn-outline-gold btn-sm" 
                  style={{ minWidth: '100px', cursor: 'pointer' }}
                >
                  Results
                </button>
                <button 
                  onClick={() => scrollToSection('notices')} 
                  className="btn btn-outline-gold btn-sm" 
                  style={{ minWidth: '100px', cursor: 'pointer' }}
                >
                  Notices
                </button>
              </div>
            </div>
          </div>
        </section>

        {/* Key College Statistics Section */}
        <section id="statistics" className="statistics-section">
          <h2 className="statistics-title">Key College Statistics</h2>
          
          <div className="grid-4">
            
            <div className="stat-card-glass">
              <div className="stat-icon-wrapper">
                <Users size={24} color="var(--primary-color)" />
              </div>
              <span className="stat-card-title">Total Students</span>
              <h3 className="stat-card-value">5,250+</h3>
              <p className="stat-card-subtext">Icons & Text</p>
            </div>

            <div className="stat-card-glass">
              <div className="stat-icon-wrapper">
                <UserSquare2 size={24} color="var(--primary-color)" />
              </div>
              <span className="stat-card-title">Faculty Members</span>
              <h3 className="stat-card-value">320+</h3>
              <p className="stat-card-subtext">Icon & Text</p>
            </div>

            <div className="stat-card-glass">
              <div className="stat-icon-wrapper">
                <BookOpen size={24} color="var(--primary-color)" />
              </div>
              <span className="stat-card-title">Courses Offered</span>
              <h3 className="stat-card-value">85+</h3>
              <p className="stat-card-subtext">Icon & Text</p>
            </div>

            <div className="stat-card-glass">
              <div className="stat-icon-wrapper">
                <GraduationCap size={24} color="var(--primary-color)" />
              </div>
              <span className="stat-card-title">Graduate Placement</span>
              <h3 className="stat-card-value">92%</h3>
              <p className="stat-card-subtext">Icon & Text</p>
            </div>

          </div>
        </section>

        {/* Academics Section */}
        <section id="academics" style={{ padding: '4rem 2.5rem', backgroundColor: 'var(--surface-color)', borderRadius: 'var(--radius-xl)', border: '1px solid var(--border-color)', marginBottom: '3rem', boxShadow: 'var(--shadow-sm)' }}>
          <div style={{ textAlign: 'center', marginBottom: '3rem' }}>
            <h2 style={{ fontSize: '2rem', fontWeight: 800, color: 'var(--navy-dark)', textTransform: 'uppercase', letterSpacing: '0.03em' }}>
              Academic Excellence
            </h2>
            <p style={{ color: 'var(--text-muted)', maxWidth: '600px', margin: '0.5rem auto 0 auto' }}>
              ASRAM College offers NBA-accredited undergraduate programs designed to nurture future industry leaders.
            </p>
          </div>
          
          <div className="grid-3">
            <div className="card" style={{ padding: '2.5rem', borderTop: '4px solid var(--primary-color)', transition: 'transform 0.2s', cursor: 'default' }}>
              <Award size={28} color="var(--primary-color)" style={{ marginBottom: '1.25rem' }} />
              <h3 style={{ fontSize: '1.25rem', fontWeight: 700, marginBottom: '0.75rem', color: 'var(--navy-dark)' }}>Computer Science</h3>
              <p style={{ fontSize: '0.875rem', color: 'var(--text-muted)', lineHeight: 1.6 }}>
                Focuses on AI/ML, Cloud Computing, Cybersecurity, and Software Engineering. Includes state-of-the-art laboratory practice and hackathons.
              </p>
            </div>
            
            <div className="card" style={{ padding: '2.5rem', borderTop: '4px solid var(--primary-color)', transition: 'transform 0.2s', cursor: 'default' }}>
              <Globe size={28} color="var(--primary-color)" style={{ marginBottom: '1.25rem' }} />
              <h3 style={{ fontSize: '1.25rem', fontWeight: 700, marginBottom: '0.75rem', color: 'var(--navy-dark)' }}>Information Technology</h3>
              <p style={{ fontSize: '0.875rem', color: 'var(--text-muted)', lineHeight: 1.6 }}>
                Covers database management, web technologies, computer networks, and full-stack enterprise software development frameworks.
              </p>
            </div>

            <div className="card" style={{ padding: '2.5rem', borderTop: '4px solid var(--primary-color)', transition: 'transform 0.2s', cursor: 'default' }}>
              <ArrowUpRight size={28} color="var(--primary-color)" style={{ marginBottom: '1.25rem' }} />
              <h3 style={{ fontSize: '1.25rem', fontWeight: 700, marginBottom: '0.75rem', color: 'var(--navy-dark)' }}>Electronics & Comm.</h3>
              <p style={{ fontSize: '0.875rem', color: 'var(--text-muted)', lineHeight: 1.6 }}>
                Specializes in VLSI design, embedded systems, digital signal processing, wireless communication networks, and modern IoT applications.
              </p>
            </div>
          </div>
        </section>

        {/* Admissions Section */}
        <section id="admissions" style={{ padding: '4rem 2.5rem', backgroundColor: 'var(--navy-dark)', borderRadius: 'var(--radius-xl)', color: '#ffffff', marginBottom: '3rem', border: '1px solid var(--navy-light)' }}>
          <div style={{ display: 'grid', gridTemplateColumns: '1.2fr 1fr', gap: '3rem', alignItems: 'center' }} className="grid-2">
            <div>
              <span style={{ color: 'var(--primary-color)', fontWeight: 700, fontSize: '0.875rem', textTransform: 'uppercase', letterSpacing: '0.1em' }}>Admissions 2026</span>
              <h2 style={{ fontSize: '2rem', fontWeight: 800, color: '#ffffff', marginTop: '0.5rem', marginBottom: '1rem', textTransform: 'uppercase' }}>
                Shape Your Future At ASRAM
              </h2>
              <p style={{ color: 'var(--text-light)', fontSize: '0.95rem', lineHeight: 1.6, marginBottom: '1.5rem' }}>
                We seek passionate, driven minds ready to tackle global engineering challenges. Our comprehensive admissions curriculum evaluates your academic aptitude and creative problem-solving skills.
              </p>
              
              <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                <div style={{ display: 'flex', gap: '0.75rem', alignItems: 'flex-start' }}>
                  <div style={{ backgroundColor: 'rgba(234,179,8,0.15)', borderRadius: '50%', padding: '0.25rem', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                    <span style={{ color: 'var(--primary-color)', fontWeight: 800, fontSize: '0.875rem', width: '1.5rem', height: '1.5rem', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>1</span>
                  </div>
                  <div>
                    <strong style={{ display: 'block', color: '#ffffff', fontSize: '0.9rem' }}>Eligibility Check</strong>
                    <span style={{ color: 'var(--text-light)', fontSize: '0.8125rem' }}>Pass 10+2 with 60% in Physics, Math, Chemistry. Valid state JEE rank.</span>
                  </div>
                </div>
                
                <div style={{ display: 'flex', gap: '0.75rem', alignItems: 'flex-start' }}>
                  <div style={{ backgroundColor: 'rgba(234,179,8,0.15)', borderRadius: '50%', padding: '0.25rem', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                    <span style={{ color: 'var(--primary-color)', fontWeight: 800, fontSize: '0.875rem', width: '1.5rem', height: '1.5rem', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>2</span>
                  </div>
                  <div>
                    <strong style={{ display: 'block', color: '#ffffff', fontSize: '0.9rem' }}>Document Verification</strong>
                    <span style={{ color: 'var(--text-light)', fontSize: '0.8125rem' }}>Submit mark sheets, JEE rank card, and identity proofs.</span>
                  </div>
                </div>
              </div>
            </div>
            
            <div className="card" style={{ backgroundColor: 'var(--navy-medium)', border: '1px solid var(--navy-light)', padding: '2.5rem', transform: 'none' }}>
              <h3 style={{ fontSize: '1.25rem', fontWeight: 800, color: '#ffffff', marginBottom: '1.25rem' }}>
                Admissions Assistance
              </h3>
              <p style={{ fontSize: '0.875rem', color: 'var(--text-light)', lineHeight: 1.5, marginBottom: '1.5rem' }}>
                Get in touch with our admissions coordinators or download the 2026 Academic Prospectus.
              </p>
              
              <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                <button onClick={() => setShowAdmissionsModal(true)} className="btn btn-gold btn-full">
                  View Detailed Guidelines
                </button>
                <a href="mailto:admissions@asram.edu" className="btn btn-outline-gold btn-full">
                  Email Helpline
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* Notice Board Section (News) */}
        <section id="news" className="notice-board-section">
          <h2 className="notice-board-title">News & Announcements</h2>

          {loading ? (
            <div style={{ textAlign: 'center', padding: '2rem', color: 'var(--text-muted)' }}>
              Loading announcements...
            </div>
          ) : (
            <div className="notice-grid-2x2">
              {notices.map((notice) => (
                <div key={notice._id} className="notice-card-premium">
                  {/* Left Column: Details */}
                  <div className="notice-content-left">
                    <div>
                      <h3 className="notice-title-premium">{notice.title}</h3>
                      <div className="notice-badges-row">
                        <span className="badge" style={{ backgroundColor: '#eff6ff', color: '#1d4ed8', fontSize: '0.65rem', padding: '0.2rem 0.6rem' }}>
                          New
                        </span>
                        {(notice.priority === 'high' || notice.isImportant) && (
                          <span className="badge" style={{ backgroundColor: 'var(--danger-light)', color: 'var(--danger-color)', fontSize: '0.65rem', padding: '0.2rem 0.6rem' }}>
                            Important
                          </span>
                        )}
                      </div>
                    </div>
                    
                    {/* View Details Link */}
                    {isAuthenticated ? (
                      <Link to={`/student/notices`} className="notice-link-premium">
                        View Details <ChevronRight size={14} />
                      </Link>
                    ) : (
                      <Link to="/login" className="notice-link-premium">
                        Sign In to View <ChevronRight size={14} />
                      </Link>
                    )}
                  </div>

                  {/* Right Column: Date Stamp */}
                  <div className="notice-date-stamp">
                    <span className="notice-date-month">{getMonthName(notice.createdAt)}</span>
                    <span className="notice-date-day">{getDayNumber(notice.createdAt)}</span>
                  </div>
                </div>
              ))}
            </div>
          )}
        </section>

        {/* Campus Life Section */}
        <section id="campus" style={{ padding: '4rem 2.5rem', backgroundColor: 'var(--surface-color)', borderRadius: 'var(--radius-xl)', border: '1px solid var(--border-color)', marginBottom: '3rem', boxShadow: 'var(--shadow-sm)' }}>
          <div style={{ textAlign: 'center', marginBottom: '3rem' }}>
            <h2 style={{ fontSize: '2rem', fontWeight: 800, color: 'var(--navy-dark)', textTransform: 'uppercase', letterSpacing: '0.03em' }}>
              Campus Life & Facilities
            </h2>
            <p style={{ color: 'var(--text-muted)', maxWidth: '600px', margin: '0.5rem auto 0 auto' }}>
              Experience modern resources and campus clubs fostering holistic student growth.
            </p>
          </div>
          
          <div className="grid-3">
            <div style={{ borderRadius: 'var(--radius-lg)', overflow: 'hidden', border: '1px solid var(--border-color)', backgroundColor: 'var(--bg-color)', display: 'flex', flexDirection: 'column' }}>
              <img src="https://images.unsplash.com/photo-1521587760476-6c12a4b040da?auto=format&fit=crop&w=400&q=80" alt="Central Library" style={{ width: '100%', height: '180px', objectFit: 'cover' }} />
              <div style={{ padding: '1.5rem', flex: 1, display: 'flex', flexDirection: 'column' }}>
                <h3 style={{ fontSize: '1.125rem', fontWeight: 700, marginBottom: '0.5rem', color: 'var(--navy-dark)' }}>Central Library</h3>
                <p style={{ fontSize: '0.8125rem', color: 'var(--text-muted)', lineHeight: 1.5, marginBottom: '1rem' }}>
                  A fully air-conditioned hub housing over 50,000 volumes, modern digital database catalogs, and silent studying study blocks.
                </p>
              </div>
            </div>

            <div style={{ borderRadius: 'var(--radius-lg)', overflow: 'hidden', border: '1px solid var(--border-color)', backgroundColor: 'var(--bg-color)', display: 'flex', flexDirection: 'column' }}>
              <img src="https://images.unsplash.com/photo-1562774053-701939374585?auto=format&fit=crop&w=400&q=80" alt="Advanced Computing Lab" style={{ width: '100%', height: '180px', objectFit: 'cover' }} />
              <div style={{ padding: '1.5rem', flex: 1, display: 'flex', flexDirection: 'column' }}>
                <h3 style={{ fontSize: '1.125rem', fontWeight: 700, marginBottom: '0.5rem', color: 'var(--navy-dark)' }}>Advanced Computing Labs</h3>
                <p style={{ fontSize: '0.8125rem', color: 'var(--text-muted)', lineHeight: 1.5, marginBottom: '1rem' }}>
                  State-of-the-art server infrastructure, modern computing terminals with AI/ML tooling libraries, and high-speed network nodes.
                </p>
              </div>
            </div>

            <div style={{ borderRadius: 'var(--radius-lg)', overflow: 'hidden', border: '1px solid var(--border-color)', backgroundColor: 'var(--bg-color)', display: 'flex', flexDirection: 'column' }}>
              <img src="https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?auto=format&fit=crop&w=400&q=80" alt="Clubs Activity" style={{ width: '100%', height: '180px', objectFit: 'cover' }} />
              <div style={{ padding: '1.5rem', flex: 1, display: 'flex', flexDirection: 'column' }}>
                <h3 style={{ fontSize: '1.125rem', fontWeight: 700, marginBottom: '0.5rem', color: 'var(--navy-dark)' }}>Clubs & Extracurriculars</h3>
                <p style={{ fontSize: '0.8125rem', color: 'var(--text-muted)', lineHeight: 1.5, marginBottom: '1rem' }}>
                  Engaging tech, cultural, and sports clubs organizing mock hackathons, placement events, and yearly competitive championships.
                </p>
              </div>
            </div>
          </div>
        </section>

      </main>

      {/* Admissions Modal */}
      {showAdmissionsModal && (
        <div style={{
          position: 'fixed',
          top: 0,
          left: 0,
          width: '100%',
          height: '100%',
          backgroundColor: 'rgba(15, 23, 42, 0.7)',
          backdropFilter: 'blur(5px)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          zIndex: 1000
        }}>
          <div className="card" style={{ width: '100%', maxWidth: '600px', padding: '2.5rem', position: 'relative', borderLeft: '8px solid var(--primary-color)' }}>
            <button 
              onClick={() => setShowAdmissionsModal(false)}
              style={{ position: 'absolute', top: '1.25rem', right: '1.25rem', background: 'none', border: 'none', color: 'var(--text-muted)', cursor: 'pointer' }}
            >
              <X size={20} />
            </button>
            <h3 style={{ fontSize: '1.5rem', fontWeight: 800, color: 'var(--navy-dark)', marginBottom: '1.5rem', borderBottom: '1px solid var(--border-color)', paddingBottom: '0.5rem' }}>
              🏫 ASRAM Admissions Guideline
            </h3>
            
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem', fontSize: '0.95rem', lineHeight: 1.5 }}>
              <div>
                <strong style={{ color: 'var(--primary-hover)', display: 'block', textTransform: 'uppercase', fontSize: '0.75rem', letterSpacing: '0.05em' }}>B.Tech Eligibility Criteria</strong>
                <span>Candidate must have passed 10+2 with Physics, Mathematics, and Chemistry/Computer Science securing at least 60% marks in aggregate. Valid rank in state JEE or JEE Main is mandatory.</span>
              </div>
              <div>
                <strong style={{ color: 'var(--primary-hover)', display: 'block', textTransform: 'uppercase', fontSize: '0.75rem', letterSpacing: '0.05em' }}>Admission Process</strong>
                <ol style={{ paddingLeft: '1.25rem', marginTop: '0.25rem', display: 'flex', flexDirection: 'column', gap: '0.25rem' }}>
                  <li>Apply online through the centralized counseling portal.</li>
                  <li>Verify academic transcripts and JEE Rank card details.</li>
                  <li>Seat allocation during counseling rounds.</li>
                  <li>Report to ASRAM Administrative Block for fee submission and registration.</li>
                </ol>
              </div>
              <div>
                <strong style={{ color: 'var(--primary-hover)', display: 'block', textTransform: 'uppercase', fontSize: '0.75rem', letterSpacing: '0.05em' }}>Key Deadlines</strong>
                <span>Admissions counseling begins on <strong>June 28, 2026</strong>. Late reporting is not permitted.</span>
              </div>
            </div>
            <div style={{ display: 'flex', justifyContent: 'flex-end', marginTop: '2rem' }}>
              <button onClick={() => setShowAdmissionsModal(false)} className="btn btn-primary btn-sm">
                Close Guidelines
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Results Modal */}
      {showResultsModal && (
        <div style={{
          position: 'fixed',
          top: 0,
          left: 0,
          width: '100%',
          height: '100%',
          backgroundColor: 'rgba(15, 23, 42, 0.7)',
          backdropFilter: 'blur(5px)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          zIndex: 1000
        }}>
          <div className="card" style={{ width: '100%', maxWidth: '600px', padding: '2.5rem', position: 'relative', borderLeft: '8px solid var(--primary-color)' }}>
            <button 
              onClick={() => setShowResultsModal(false)}
              style={{ position: 'absolute', top: '1.25rem', right: '1.25rem', background: 'none', border: 'none', color: 'var(--text-muted)', cursor: 'pointer' }}
            >
              <X size={20} />
            </button>
            <h3 style={{ fontSize: '1.5rem', fontWeight: 800, color: 'var(--navy-dark)', marginBottom: '1.5rem', borderBottom: '1px solid var(--border-color)', paddingBottom: '0.5rem' }}>
              🏆 Academic & Placement Results
            </h3>
            
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem', fontSize: '0.95rem', lineHeight: 1.5 }}>
              <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
                <div style={{ flex: 1, padding: '1rem', backgroundColor: 'var(--bg-color)', borderRadius: 'var(--radius-md)', textAlign: 'center' }}>
                  <span style={{ fontSize: '2rem', fontWeight: 800, color: 'var(--primary-hover)', display: 'block' }}>92%</span>
                  <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)', fontWeight: 600 }}>PLACEMENT RATE</span>
                </div>
                <div style={{ flex: 1, padding: '1rem', backgroundColor: 'var(--bg-color)', borderRadius: 'var(--radius-md)', textAlign: 'center' }}>
                  <span style={{ fontSize: '2rem', fontWeight: 800, color: 'var(--primary-hover)', display: 'block' }}>14 LPA</span>
                  <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)', fontWeight: 600 }}>AVERAGE PACKAGE</span>
                </div>
                <div style={{ flex: 1, padding: '1rem', backgroundColor: 'var(--bg-color)', borderRadius: 'var(--radius-md)', textAlign: 'center' }}>
                  <span style={{ fontSize: '2rem', fontWeight: 800, color: 'var(--primary-hover)', display: 'block' }}>32 LPA</span>
                  <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)', fontWeight: 600 }}>HIGHEST PACKAGE</span>
                </div>
              </div>

              <div>
                <strong style={{ color: 'var(--primary-hover)', display: 'block', textTransform: 'uppercase', fontSize: '0.75rem', letterSpacing: '0.05em' }}>Top Recruiters</strong>
                <span style={{ fontSize: '0.875rem' }}>Microsoft, Amazon, Cognizant, TCS, Infosys, Capgemini, and leading tech startups.</span>
              </div>
              <div>
                <strong style={{ color: 'var(--primary-hover)', display: 'block', textTransform: 'uppercase', fontSize: '0.75rem', letterSpacing: '0.05em' }}>Recent Academic Achievements</strong>
                <ul style={{ paddingLeft: '1.25rem', marginTop: '0.25rem', display: 'flex', flexDirection: 'column', gap: '0.25rem' }}>
                  <li>Ranked top 10 engineering colleges in regional counseling statistics.</li>
                  <li>Over 45 research papers published by final-year students in index journals.</li>
                  <li>Winner of Regional Hackathon 2026.</li>
                </ul>
              </div>
            </div>
            <div style={{ display: 'flex', justifyContent: 'flex-end', marginTop: '2rem' }}>
              <button onClick={() => setShowResultsModal(false)} className="btn btn-primary btn-sm">
                Close Results
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Footer */}
      <footer style={{
        backgroundColor: 'var(--navy-dark)',
        borderTop: '1px solid var(--navy-light)',
        padding: '2rem 1.5rem',
        textAlign: 'center',
        marginTop: 'auto'
      }}>
        <div style={{ display: 'flex', gap: '2rem', justifyContent: 'center', marginBottom: '1.25rem', flexWrap: 'wrap' }}>
          <a href="#statistics" style={{ color: 'var(--text-light)', fontSize: '0.875rem', fontWeight: 500 }}>About</a>
          <a href="#statistics" style={{ color: 'var(--text-light)', fontSize: '0.875rem', fontWeight: 500 }}>Contact</a>
          <a href="#statistics" style={{ color: 'var(--text-light)', fontSize: '0.875rem', fontWeight: 500 }}>Careers</a>
          <a href="#statistics" style={{ color: 'var(--text-light)', fontSize: '0.875rem', fontWeight: 500 }}>Privacy Policy</a>
          <a href="#statistics" style={{ color: 'var(--text-light)', fontSize: '0.875rem', fontWeight: 500 }}>Terms</a>
        </div>
        <p style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>
          © 2026 ASRAM College. All Rights Reserved. CSE Department Graduation Project.
        </p>
      </footer>
    </div>
  );
};

export default Landing;
