import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { GraduationCap, ArrowRight, ShieldCheck, Zap, Database, Search, AlertCircle } from 'lucide-react';
import API from '../api';

const HomePage = () => {
  const [searchId, setSearchId] = useState('');
  const [searchResult, setSearchResult] = useState(null);
  const [searchLoading, setSearchLoading] = useState(false);
  const [searchError, setSearchError] = useState('');

  const handleSearch = async (e) => {
    e.preventDefault();
    if (!searchId.trim()) return;
    
    setSearchLoading(true);
    setSearchError('');
    setSearchResult(null);

    try {
      const response = await API.get('/applications');
      const apps = response.data || [];
      const match = apps.find(
        (app) => app.studentId?.toLowerCase() === searchId.trim().toLowerCase() || app.id === searchId.trim()
      );

      if (match) {
        setSearchResult(match);
      } else {
        setSearchError(`No application record found for ID: "${searchId}"`);
      }
    } catch (err) {
      setSearchError('Failed to query application database. Make sure backend is running.');
    } finally {
      setSearchLoading(false);
    }
  };

  return (
    <div className="main-content app-container">
      {/* Hero Section */}
      <div style={{
        display: 'grid',
        gridTemplateColumns: '1.2fr 1fr',
        gap: '40px',
        alignItems: 'center',
        margin: '20px 0 60px 0',
      }}>
        <div>
          <div style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: '8px',
            padding: '6px 16px',
            borderRadius: '9999px',
            background: 'rgba(99, 102, 241, 0.15)',
            border: '1px solid rgba(99, 102, 241, 0.3)',
            color: '#a5b4fc',
            fontSize: '0.85rem',
            fontWeight: '600',
            marginBottom: '20px',
          }}>
            <Zap size={14} color="#818cf8" /> Unified Student Platform
          </div>

          <h1 style={{
            fontSize: '3.4rem',
            fontWeight: '800',
            fontFamily: 'var(--font-display)',
            lineHeight: 1.15,
            marginBottom: '20px',
          }}>
            Streamline Student Applications <span className="text-gradient-cyan">Intelligently</span>
          </h1>

          <p style={{
            fontSize: '1.1rem',
            color: 'var(--text-muted)',
            lineHeight: 1.6,
            marginBottom: '32px',
            maxWidth: '560px',
          }}>
            A centralized data management ecosystem designed for students and administrative officers. Submit scholarship requests, monitor status in real-time, and manage applications effortlessly.
          </p>

          <div style={{ display: 'flex', gap: '16px', flexWrap: 'wrap' }}>
            <Link to="/apply" className="btn-primary" style={{ padding: '14px 28px', fontSize: '1rem' }}>
              Submit Application <ArrowRight size={18} />
            </Link>

            <Link to="/admin" className="btn-secondary" style={{ padding: '14px 28px', fontSize: '1rem' }}>
              Admin Dashboard
            </Link>
          </div>
        </div>

        {/* Hero Glass Card Widget */}
        <div className="glass-panel" style={{ padding: '32px', position: 'relative' }}>
          <div style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            marginBottom: '24px',
            borderBottom: '1px solid var(--border-glass)',
            paddingBottom: '16px',
          }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
              <div style={{
                width: '36px',
                height: '36px',
                borderRadius: '10px',
                background: 'rgba(6, 182, 212, 0.2)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
              }}>
                <Search size={18} color="#38bdf8" />
              </div>
              <div>
                <h3 style={{ fontSize: '1.05rem', fontWeight: '700' }}>Quick Status Checker</h3>
                <p style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>Track application progress instantly</p>
              </div>
            </div>
            <span style={{ fontSize: '0.75rem', color: '#818cf8', fontWeight: '600' }}>Live API</span>
          </div>

          <form onSubmit={handleSearch} style={{ marginBottom: '20px' }}>
            <div className="form-group" style={{ marginBottom: '12px' }}>
              <label className="form-label">Student ID or Record ID</label>
              <div style={{ display: 'flex', gap: '10px' }}>
                <input
                  type="text"
                  className="input-glass"
                  placeholder="e.g. STU001 or ObjectId"
                  value={searchId}
                  onChange={(e) => setSearchId(e.target.value)}
                />
                <button type="submit" className="btn-primary" style={{ padding: '10px 18px' }} disabled={searchLoading}>
                  {searchLoading ? 'Checking...' : 'Check'}
                </button>
              </div>
            </div>
          </form>

          {searchResult && (
            <div style={{
              background: 'rgba(15, 23, 42, 0.8)',
              borderRadius: '14px',
              padding: '16px',
              border: '1px solid var(--border-glass-bright)',
              animation: 'fadeIn 0.3s ease',
            }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '10px' }}>
                <span style={{ fontWeight: '700', fontSize: '0.95rem' }}>{searchResult.fullName}</span>
                <span className={`badge badge-${searchResult.status}`}>
                  {searchResult.status}
                </span>
              </div>
              <div style={{ fontSize: '0.85rem', color: 'var(--text-muted)', display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '6px' }}>
                <div>Student ID: <strong style={{ color: '#ffffff' }}>{searchResult.studentId}</strong></div>
                <div>Course: <strong style={{ color: '#ffffff' }}>{searchResult.course}</strong></div>
              </div>
            </div>
          )}

          {searchError && (
            <div style={{
              padding: '12px 16px',
              borderRadius: '12px',
              background: 'rgba(244, 63, 94, 0.15)',
              border: '1px solid rgba(244, 63, 94, 0.3)',
              color: '#f87171',
              fontSize: '0.88rem',
              display: 'flex',
              alignItems: 'center',
              gap: '8px',
            }}>
              <AlertCircle size={16} /> {searchError}
            </div>
          )}
        </div>
      </div>

      {/* Feature Cards Grid */}
      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
        gap: '24px',
        marginTop: '40px',
      }}>
        <div className="glass-panel glass-panel-hover" style={{ padding: '28px' }}>
          <div style={{
            width: '48px',
            height: '48px',
            borderRadius: '14px',
            background: 'rgba(99, 102, 241, 0.2)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            marginBottom: '20px',
          }}>
            <GraduationCap size={24} color="#818cf8" />
          </div>
          <h3 style={{ fontSize: '1.2rem', fontWeight: '700', marginBottom: '10px' }}>Student Portal</h3>
          <p style={{ color: 'var(--text-muted)', fontSize: '0.92rem', lineHeight: 1.5 }}>
            Submit student applications with full personal details, academic course selection, and justification reasons.
          </p>
        </div>

        <div className="glass-panel glass-panel-hover" style={{ padding: '28px' }}>
          <div style={{
            width: '48px',
            height: '48px',
            borderRadius: '14px',
            background: 'rgba(16, 185, 129, 0.2)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            marginBottom: '20px',
          }}>
            <ShieldCheck size={24} color="#34d399" />
          </div>
          <h3 style={{ fontSize: '1.2rem', fontWeight: '700', marginBottom: '10px' }}>Admin Dashboard</h3>
          <p style={{ color: 'var(--text-muted)', fontSize: '0.92rem', lineHeight: 1.5 }}>
            Comprehensive administration hub to inspect, filter, approve, reject, or delete submitted application records.
          </p>
        </div>

        <div className="glass-panel glass-panel-hover" style={{ padding: '28px' }}>
          <div style={{
            width: '48px',
            height: '48px',
            borderRadius: '14px',
            background: 'rgba(6, 182, 212, 0.2)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            marginBottom: '20px',
          }}>
            <Database size={24} color="#38bdf8" />
          </div>
          <h3 style={{ fontSize: '1.2rem', fontWeight: '700', marginBottom: '10px' }}>MongoDB Persistence</h3>
          <p style={{ color: 'var(--text-muted)', fontSize: '0.92rem', lineHeight: 1.5 }}>
            Robust Spring Data MongoDB persistence backend handling user authentication and application document store.
          </p>
        </div>
      </div>
    </div>
  );
};

export default HomePage;
