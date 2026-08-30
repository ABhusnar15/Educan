import React, { useState, useEffect } from 'react';
import { Check, X, Trash2, Search, RefreshCw, AlertCircle, CheckCircle, ShieldAlert, Filter } from 'lucide-react';
import API from '../api';

const AdminPage = ({ user }) => {
  const [applications, setApplications] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [filterStatus, setFilterStatus] = useState('ALL');
  const [searchQuery, setSearchQuery] = useState('');
  const [actionSuccess, setActionSuccess] = useState('');

  // Confirmation Modal state
  const [deleteTarget, setDeleteTarget] = useState(null);

  const fetchApplications = async () => {
    setLoading(true);
    setError('');
    try {
      const response = await API.get('/applications');
      setApplications(response.data || []);
    } catch (err) {
      setError('Failed to load applications from MongoDB backend. Please ensure the backend is running.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchApplications();
  }, []);

  const handleUpdateStatus = async (id, newStatus) => {
    setActionSuccess('');
    try {
      await API.patch(`/applications/${id}?status=${newStatus}`);
      setActionSuccess(`Application status updated to ${newStatus}`);
      setApplications((prev) =>
        prev.map((app) => (app.id === id ? { ...app, status: newStatus, updatedAt: new Date().toISOString() } : app))
      );
    } catch (err) {
      setError('Failed to update application status.');
    }
  };

  const handleDelete = async (id) => {
    setActionSuccess('');
    try {
      await API.delete(`/applications/${id}`);
      setActionSuccess('Application record deleted successfully.');
      setApplications((prev) => prev.filter((app) => app.id !== id));
      setDeleteTarget(null);
    } catch (err) {
      setError('Failed to delete application record.');
    }
  };

  // Filtered applications
  const filteredApps = applications.filter((app) => {
    const matchesStatus = filterStatus === 'ALL' || app.status === filterStatus;
    const q = searchQuery.toLowerCase();
    const matchesQuery =
      !searchQuery ||
      app.fullName?.toLowerCase().includes(q) ||
      app.studentId?.toLowerCase().includes(q) ||
      app.course?.toLowerCase().includes(q);
    return matchesStatus && matchesQuery;
  });

  // Calculate metrics
  const totalCount = applications.length;
  const pendingCount = applications.filter((a) => a.status === 'PENDING').length;
  const approvedCount = applications.filter((a) => a.status === 'APPROVED').length;
  const rejectedCount = applications.filter((a) => a.status === 'REJECTED').length;

  return (
    <div className="main-content app-container">
      {/* Header */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '32px', flexWrap: 'wrap', gap: '16px' }}>
        <div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '6px' }}>
            <h1 style={{ fontSize: '2.4rem', fontWeight: '800', fontFamily: 'var(--font-display)' }}>
              Admin <span className="text-gradient-cyan">Dashboard</span>
            </h1>
            <span style={{
              background: 'rgba(99, 102, 241, 0.2)',
              border: '1px solid rgba(99, 102, 241, 0.4)',
              color: '#a5b4fc',
              padding: '4px 10px',
              borderRadius: '8px',
              fontSize: '0.75rem',
              fontWeight: '700',
            }}>
              REST & MongoDB persist
            </span>
          </div>
          <p style={{ color: 'var(--text-muted)', fontSize: '0.95rem' }}>
            Review, approve, reject, or manage all student application entries.
          </p>
        </div>

        <button onClick={fetchApplications} className="btn-secondary" style={{ padding: '10px 18px', fontSize: '0.88rem' }}>
          <RefreshCw size={16} className={loading ? 'spin' : ''} /> Refresh Data
        </button>
      </div>

      {/* Stats Overview */}
      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
        gap: '20px',
        marginBottom: '32px',
      }}>
        <div className="glass-panel" style={{ padding: '20px 24px' }}>
          <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)', fontWeight: '600', textTransform: 'uppercase' }}>Total Applications</span>
          <div style={{ fontSize: '2.2rem', fontWeight: '800', marginTop: '6px', color: '#ffffff' }}>{totalCount}</div>
        </div>

        <div className="glass-panel" style={{ padding: '20px 24px', borderLeft: '4px solid #fbbf24' }}>
          <span style={{ fontSize: '0.8rem', color: '#fbbf24', fontWeight: '600', textTransform: 'uppercase' }}>Pending</span>
          <div style={{ fontSize: '2.2rem', fontWeight: '800', marginTop: '6px', color: '#fbbf24' }}>{pendingCount}</div>
        </div>

        <div className="glass-panel" style={{ padding: '20px 24px', borderLeft: '4px solid #34d399' }}>
          <span style={{ fontSize: '0.8rem', color: '#34d399', fontWeight: '600', textTransform: 'uppercase' }}>Approved</span>
          <div style={{ fontSize: '2.2rem', fontWeight: '800', marginTop: '6px', color: '#34d399' }}>{approvedCount}</div>
        </div>

        <div className="glass-panel" style={{ padding: '20px 24px', borderLeft: '4px solid #f87171' }}>
          <span style={{ fontSize: '0.8rem', color: '#f87171', fontWeight: '600', textTransform: 'uppercase' }}>Rejected</span>
          <div style={{ fontSize: '2.2rem', fontWeight: '800', marginTop: '6px', color: '#f87171' }}>{rejectedCount}</div>
        </div>
      </div>

      {/* Notifications */}
      {actionSuccess && (
        <div style={{
          padding: '12px 16px',
          borderRadius: '12px',
          background: 'rgba(16, 185, 129, 0.15)',
          border: '1px solid rgba(16, 185, 129, 0.3)',
          color: '#34d399',
          fontSize: '0.9rem',
          marginBottom: '24px',
          display: 'flex',
          alignItems: 'center',
          gap: '8px',
        }}>
          <CheckCircle size={18} /> {actionSuccess}
        </div>
      )}

      {error && (
        <div style={{
          padding: '12px 16px',
          borderRadius: '12px',
          background: 'rgba(244, 63, 94, 0.15)',
          border: '1px solid rgba(244, 63, 94, 0.3)',
          color: '#f87171',
          fontSize: '0.9rem',
          marginBottom: '24px',
          display: 'flex',
          alignItems: 'center',
          gap: '8px',
        }}>
          <AlertCircle size={18} /> {error}
        </div>
      )}

      {/* Control Bar: Filters & Search */}
      <div className="glass-panel" style={{ padding: '20px', marginBottom: '28px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '16px' }}>
        {/* Status Tabs */}
        <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
          {['ALL', 'PENDING', 'APPROVED', 'REJECTED'].map((st) => (
            <button
              key={st}
              onClick={() => setFilterStatus(st)}
              style={{
                padding: '8px 16px',
                borderRadius: '10px',
                border: '1px solid',
                borderColor: filterStatus === st ? 'rgba(99, 102, 241, 0.6)' : 'transparent',
                background: filterStatus === st ? 'rgba(99, 102, 241, 0.25)' : 'rgba(255, 255, 255, 0.05)',
                color: filterStatus === st ? '#ffffff' : 'var(--text-muted)',
                fontWeight: '600',
                fontSize: '0.85rem',
                cursor: 'pointer',
                transition: 'all 0.2s ease',
              }}
            >
              {st}
            </button>
          ))}
        </div>

        {/* Search Input */}
        <div style={{ position: 'relative', width: '280px' }}>
          <Search size={16} color="var(--text-dim)" style={{ position: 'absolute', left: '12px', top: '50%', transform: 'translateY(-50%)' }} />
          <input
            type="text"
            className="input-glass"
            style={{ paddingLeft: '38px', padding: '8px 14px 8px 38px', fontSize: '0.88rem' }}
            placeholder="Search student, ID or course..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </div>
      </div>

      {/* Applications Cards/Grid Container */}
      {loading ? (
        <div className="glass-panel" style={{ padding: '60px', textAlign: 'center', color: 'var(--text-muted)' }}>
          <RefreshCw size={28} className="spin" style={{ marginBottom: '12px' }} />
          <p>Loading student application records...</p>
        </div>
      ) : filteredApps.length === 0 ? (
        <div className="glass-panel" style={{ padding: '60px', textAlign: 'center', color: 'var(--text-muted)' }}>
          <Filter size={32} style={{ marginBottom: '12px', opacity: 0.5 }} />
          <h3 style={{ fontSize: '1.2rem', color: '#ffffff', marginBottom: '6px' }}>No Applications Found</h3>
          <p style={{ fontSize: '0.9rem' }}>
            {searchQuery || filterStatus !== 'ALL'
              ? 'No application matches your current search or status filter.'
              : 'No student applications exist in MongoDB yet.'}
          </p>
        </div>
      ) : (
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(350px, 1fr))', gap: '24px' }}>
          {filteredApps.map((app) => (
            <div key={app.id} className="glass-panel glass-panel-hover" style={{ padding: '24px', display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
              <div>
                {/* Header Row */}
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '16px' }}>
                  <div>
                    <h3 style={{ fontSize: '1.2rem', fontWeight: '700', color: '#ffffff', marginBottom: '4px' }}>
                      {app.fullName}
                    </h3>
                    <span style={{ fontSize: '0.8rem', color: '#818cf8', fontWeight: '600' }}>
                      ID: {app.studentId}
                    </span>
                  </div>
                  <span className={`badge badge-${app.status}`}>
                    {app.status}
                  </span>
                </div>

                {/* Details grid */}
                <div style={{
                  background: 'rgba(15, 23, 42, 0.6)',
                  borderRadius: '12px',
                  padding: '14px',
                  marginBottom: '16px',
                  display: 'grid',
                  gridTemplateColumns: '1fr 1fr',
                  gap: '10px',
                  fontSize: '0.85rem',
                }}>
                  <div>
                    <span style={{ color: 'var(--text-muted)', display: 'block', fontSize: '0.75rem' }}>Course</span>
                    <strong style={{ color: '#e2e8f0' }}>{app.course}</strong>
                  </div>
                  <div>
                    <span style={{ color: 'var(--text-muted)', display: 'block', fontSize: '0.75rem' }}>DOB</span>
                    <strong style={{ color: '#e2e8f0' }}>{app.dob}</strong>
                  </div>
                  <div>
                    <span style={{ color: 'var(--text-muted)', display: 'block', fontSize: '0.75rem' }}>Phone</span>
                    <strong style={{ color: '#e2e8f0' }}>{app.phone}</strong>
                  </div>
                  <div>
                    <span style={{ color: 'var(--text-muted)', display: 'block', fontSize: '0.75rem' }}>Submitted</span>
                    <strong style={{ color: '#e2e8f0' }}>
                      {app.createdAt ? new Date(app.createdAt).toLocaleDateString() : 'N/A'}
                    </strong>
                  </div>
                </div>

                {/* Reason / Statement */}
                <div style={{ marginBottom: '20px' }}>
                  <span style={{ color: 'var(--text-muted)', fontSize: '0.78rem', fontWeight: '600', display: 'block', marginBottom: '4px' }}>
                    Statement / Reason:
                  </span>
                  <p style={{
                    fontSize: '0.88rem',
                    color: '#cbd5e1',
                    background: 'rgba(255, 255, 255, 0.03)',
                    padding: '10px 12px',
                    borderRadius: '8px',
                    lineHeight: 1.4,
                    maxHeight: '80px',
                    overflowY: 'auto',
                  }}>
                    {app.reason}
                  </p>
                </div>
              </div>

              {/* Admin Action Buttons */}
              <div style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                borderTop: '1px solid var(--border-glass)',
                paddingTop: '16px',
                gap: '8px',
              }}>
                <div style={{ display: 'flex', gap: '8px' }}>
                  <button
                    onClick={() => handleUpdateStatus(app.id, 'APPROVED')}
                    className="btn-approve"
                    title="Approve Application"
                    disabled={app.status === 'APPROVED'}
                    style={{ opacity: app.status === 'APPROVED' ? 0.5 : 1 }}
                  >
                    <Check size={14} /> Approve
                  </button>

                  <button
                    onClick={() => handleUpdateStatus(app.id, 'REJECTED')}
                    className="btn-danger"
                    title="Reject Application"
                    disabled={app.status === 'REJECTED'}
                    style={{ opacity: app.status === 'REJECTED' ? 0.5 : 1 }}
                  >
                    <X size={14} /> Reject
                  </button>
                </div>

                <button
                  onClick={() => setDeleteTarget(app)}
                  style={{
                    background: 'rgba(244, 63, 94, 0.1)',
                    border: '1px solid rgba(244, 63, 94, 0.2)',
                    color: '#f87171',
                    padding: '8px',
                    borderRadius: '8px',
                    cursor: 'pointer',
                  }}
                  title="Delete Application Record"
                >
                  <Trash2 size={16} />
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Delete Confirmation Modal */}
      {deleteTarget && (
        <div style={{
          position: 'fixed',
          top: 0,
          left: 0,
          width: '100vw',
          height: '100vh',
          background: 'rgba(0, 0, 0, 0.75)',
          backdropFilter: 'blur(10px)',
          zIndex: 2000,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          padding: '20px',
        }}>
          <div className="glass-panel" style={{ width: '100%', maxWidth: '420px', padding: '32px' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '16px', color: '#f87171' }}>
              <ShieldAlert size={28} />
              <h3 style={{ fontSize: '1.3rem', fontWeight: '800' }}>Confirm Delete</h3>
            </div>
            <p style={{ color: 'var(--text-muted)', fontSize: '0.95rem', marginBottom: '24px', lineHeight: 1.5 }}>
              Are you sure you want to permanently delete the application record for <strong style={{ color: '#ffffff' }}>{deleteTarget.fullName}</strong> (ID: {deleteTarget.studentId})?
            </p>

            <div style={{ display: 'flex', gap: '12px', justifyContent: 'flex-end' }}>
              <button onClick={() => setDeleteTarget(null)} className="btn-secondary" style={{ padding: '10px 18px' }}>
                Cancel
              </button>
              <button onClick={() => handleDelete(deleteTarget.id)} className="btn-danger" style={{ padding: '10px 18px' }}>
                Delete Record
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default AdminPage;
