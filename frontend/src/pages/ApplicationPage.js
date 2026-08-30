import React, { useState } from 'react';
import { Send, CheckCircle2, User, Hash, BookOpen, Calendar, Phone, MessageSquare, AlertCircle } from 'lucide-react';
import API from '../api';

const ApplicationPage = () => {
  const [formData, setFormData] = useState({
    fullName: '',
    studentId: '',
    course: 'Engineering',
    dob: '',
    phone: '',
    reason: '',
  });

  const [loading, setLoading] = useState(false);
  const [submittedApp, setSubmittedApp] = useState(null);
  const [error, setError] = useState('');

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    const { fullName, studentId, course, dob, phone, reason } = formData;
    if (!fullName || !studentId || !course || !dob || !phone || !reason) {
      setError('Please complete all form fields before submitting.');
      return;
    }

    setLoading(true);

    try {
      const response = await API.post('/applications', formData);
      setSubmittedApp(response.data);
    } catch (err) {
      const msg = err.response?.data?.error || 'Failed to submit application. Make sure backend is running.';
      setError(msg);
    } finally {
      setLoading(false);
    }
  };

  const handleReset = () => {
    setSubmittedApp(null);
    setFormData({
      fullName: '',
      studentId: '',
      course: 'Engineering',
      dob: '',
      phone: '',
      reason: '',
    });
  };

  return (
    <div className="main-content app-container">
      <div style={{ maxWidth: '720px', margin: '0 auto' }}>
        
        {/* Header */}
        <div style={{ textAlign: 'center', marginBottom: '36px' }}>
          <h1 style={{ fontSize: '2.4rem', fontWeight: '800', fontFamily: 'var(--font-display)', marginBottom: '10px' }}>
            Student Application <span className="text-gradient">Portal</span>
          </h1>
          <p style={{ color: 'var(--text-muted)', fontSize: '1rem' }}>
            Fill out the official application form below to request admission, scholarship, or course approval.
          </p>
        </div>

        {submittedApp ? (
          <div className="glass-panel" style={{ padding: '40px', textAlign: 'center', animation: 'fadeIn 0.3s ease' }}>
            <div style={{
              width: '64px',
              height: '64px',
              borderRadius: '50%',
              background: 'rgba(16, 185, 129, 0.2)',
              border: '1px solid rgba(16, 185, 129, 0.4)',
              display: 'inline-flex',
              alignItems: 'center',
              justifyContent: 'center',
              marginBottom: '20px',
            }}>
              <CheckCircle2 size={36} color="#34d399" />
            </div>

            <h2 style={{ fontSize: '1.8rem', fontWeight: '800', marginBottom: '8px' }}>
              Application Submitted!
            </h2>
            <p style={{ color: 'var(--text-muted)', marginBottom: '28px' }}>
              Your application has been logged into the system with status <strong className="badge badge-PENDING">PENDING</strong>.
            </p>

            <div style={{
              background: 'rgba(15, 23, 42, 0.7)',
              borderRadius: '16px',
              padding: '24px',
              textAlign: 'left',
              border: '1px solid var(--border-glass)',
              marginBottom: '28px',
            }}>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px', fontSize: '0.92rem' }}>
                <div>
                  <span style={{ color: 'var(--text-muted)', display: 'block', fontSize: '0.8rem' }}>Record ID</span>
                  <strong>{submittedApp.id}</strong>
                </div>
                <div>
                  <span style={{ color: 'var(--text-muted)', display: 'block', fontSize: '0.8rem' }}>Student ID</span>
                  <strong>{submittedApp.studentId}</strong>
                </div>
                <div>
                  <span style={{ color: 'var(--text-muted)', display: 'block', fontSize: '0.8rem' }}>Full Name</span>
                  <strong>{submittedApp.fullName}</strong>
                </div>
                <div>
                  <span style={{ color: 'var(--text-muted)', display: 'block', fontSize: '0.8rem' }}>Course Program</span>
                  <strong>{submittedApp.course}</strong>
                </div>
              </div>
            </div>

            <button onClick={handleReset} className="btn-primary" style={{ padding: '12px 28px' }}>
              Submit Another Application
            </button>
          </div>
        ) : (
          <div className="glass-panel" style={{ padding: '36px' }}>
            {error && (
              <div style={{
                padding: '12px 16px',
                borderRadius: '12px',
                background: 'rgba(244, 63, 94, 0.15)',
                border: '1px solid rgba(244, 63, 94, 0.3)',
                color: '#f87171',
                fontSize: '0.88rem',
                marginBottom: '24px',
                display: 'flex',
                alignItems: 'center',
                gap: '8px',
              }}>
                <AlertCircle size={16} /> {error}
              </div>
            )}

            <form onSubmit={handleSubmit}>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px' }}>
                {/* Full Name */}
                <div className="form-group">
                  <label className="form-label">Full Name</label>
                  <div style={{ position: 'relative' }}>
                    <User size={18} color="var(--text-dim)" style={{ position: 'absolute', left: '14px', top: '50%', transform: 'translateY(-50%)' }} />
                    <input
                      type="text"
                      name="fullName"
                      className="input-glass"
                      style={{ paddingLeft: '44px' }}
                      placeholder="Jane Doe"
                      value={formData.fullName}
                      onChange={handleChange}
                      required
                    />
                  </div>
                </div>

                {/* Student ID */}
                <div className="form-group">
                  <label className="form-label">Student ID</label>
                  <div style={{ position: 'relative' }}>
                    <Hash size={18} color="var(--text-dim)" style={{ position: 'absolute', left: '14px', top: '50%', transform: 'translateY(-50%)' }} />
                    <input
                      type="text"
                      name="studentId"
                      className="input-glass"
                      style={{ paddingLeft: '44px' }}
                      placeholder="STU001"
                      value={formData.studentId}
                      onChange={handleChange}
                      required
                    />
                  </div>
                </div>
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px' }}>
                {/* Course */}
                <div className="form-group">
                  <label className="form-label">Course / Program</label>
                  <div style={{ position: 'relative' }}>
                    <BookOpen size={18} color="var(--text-dim)" style={{ position: 'absolute', left: '14px', top: '50%', transform: 'translateY(-50%)', zIndex: 1 }} />
                    <select
                      name="course"
                      className="input-glass"
                      style={{ paddingLeft: '44px', cursor: 'pointer', appearance: 'none' }}
                      value={formData.course}
                      onChange={handleChange}
                      required
                    >
                      <option value="Engineering" style={{ background: '#0f172a' }}>Engineering</option>
                      <option value="Computer Science" style={{ background: '#0f172a' }}>Computer Science</option>
                      <option value="Business Administration" style={{ background: '#0f172a' }}>Business Administration</option>
                      <option value="Data Science & AI" style={{ background: '#0f172a' }}>Data Science & AI</option>
                      <option value="Medicine & Health" style={{ background: '#0f172a' }}>Medicine & Health</option>
                    </select>
                  </div>
                </div>

                {/* Date of Birth */}
                <div className="form-group">
                  <label className="form-label">Date of Birth</label>
                  <div style={{ position: 'relative' }}>
                    <Calendar size={18} color="var(--text-dim)" style={{ position: 'absolute', left: '14px', top: '50%', transform: 'translateY(-50%)' }} />
                    <input
                      type="date"
                      name="dob"
                      className="input-glass"
                      style={{ paddingLeft: '44px', colorScheme: 'dark' }}
                      value={formData.dob}
                      onChange={handleChange}
                      required
                    />
                  </div>
                </div>
              </div>

              {/* Phone Number */}
              <div className="form-group">
                <label className="form-label">Phone Number</label>
                <div style={{ position: 'relative' }}>
                  <Phone size={18} color="var(--text-dim)" style={{ position: 'absolute', left: '14px', top: '50%', transform: 'translateY(-50%)' }} />
                  <input
                    type="tel"
                    name="phone"
                    className="input-glass"
                    style={{ paddingLeft: '44px' }}
                    placeholder="9876543210"
                    value={formData.phone}
                    onChange={handleChange}
                    required
                  />
                </div>
              </div>

              {/* Reason / Statement */}
              <div className="form-group">
                <label className="form-label">Reason for Application / Statement</label>
                <div style={{ position: 'relative' }}>
                  <MessageSquare size={18} color="var(--text-dim)" style={{ position: 'absolute', left: '14px', top: '16px' }} />
                  <textarea
                    name="reason"
                    className="input-glass"
                    style={{ paddingLeft: '44px', minHeight: '110px', resize: 'vertical' }}
                    placeholder="Explain your motivation or scholarship application details..."
                    value={formData.reason}
                    onChange={handleChange}
                    required
                  />
                </div>
              </div>

              <button
                type="submit"
                className="btn-primary"
                style={{ width: '100%', padding: '14px', fontSize: '1rem', marginTop: '10px' }}
                disabled={loading}
              >
                {loading ? 'Submitting Application...' : (
                  <>
                    <Send size={18} /> Submit Application
                  </>
                )}
              </button>
            </form>
          </div>
        )}
      </div>
    </div>
  );
};

export default ApplicationPage;
