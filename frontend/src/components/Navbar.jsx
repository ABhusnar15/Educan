import React from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { GraduationCap, LogOut, User, ShieldAlert, FileText, Home } from 'lucide-react';

const Navbar = ({ user, handleLogout }) => {
  const navigate = useNavigate();
  const location = useLocation();

  const isActive = (path) => location.pathname === path;

  return (
    <nav style={{
      position: 'fixed',
      top: '16px',
      left: '50%',
      transform: 'translateX(-50%)',
      width: '92%',
      maxWidth: '1280px',
      zIndex: 1000,
      background: 'rgba(15, 23, 42, 0.75)',
      backdropFilter: 'blur(20px)',
      WebkitBackdropFilter: 'blur(20px)',
      border: '1px solid rgba(255, 255, 255, 0.15)',
      borderRadius: '20px',
      padding: '12px 28px',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between',
      boxShadow: '0 12px 35px rgba(0, 0, 0, 0.4)',
    }}>
      {/* Brand Logo */}
      <Link to="/" style={{ display: 'flex', alignItems: 'center', gap: '12px', textDecoration: 'none' }}>
        <div style={{
          width: '42px',
          height: '42px',
          borderRadius: '12px',
          background: 'linear-gradient(135deg, #6366f1 0%, #06b6d4 100%)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          boxShadow: '0 4px 15px rgba(99, 102, 241, 0.4)',
        }}>
          <GraduationCap size={24} color="#ffffff" />
        </div>
        <div>
          <span style={{ fontSize: '1.25rem', fontWeight: '800', fontFamily: 'var(--font-display)', color: '#ffffff' }}>
            Edu<span style={{ color: '#818cf8' }}>Flow</span>
          </span>
          <span style={{ display: 'block', fontSize: '0.68rem', color: 'var(--text-muted)', fontWeight: '500' }}>
            Education Data Platform
          </span>
        </div>
      </Link>

      {/* Nav Links */}
      <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
        <Link to="/" style={{
          display: 'flex',
          alignItems: 'center',
          gap: '6px',
          padding: '8px 16px',
          borderRadius: '12px',
          textDecoration: 'none',
          fontSize: '0.9rem',
          fontWeight: '600',
          color: isActive('/') ? '#ffffff' : 'var(--text-muted)',
          background: isActive('/') ? 'rgba(99, 102, 241, 0.2)' : 'transparent',
          border: isActive('/') ? '1px solid rgba(99, 102, 241, 0.4)' : '1px solid transparent',
          transition: 'all 0.2s ease',
        }}>
          <Home size={16} /> Home
        </Link>

        <Link to="/apply" style={{
          display: 'flex',
          alignItems: 'center',
          gap: '6px',
          padding: '8px 16px',
          borderRadius: '12px',
          textDecoration: 'none',
          fontSize: '0.9rem',
          fontWeight: '600',
          color: isActive('/apply') ? '#ffffff' : 'var(--text-muted)',
          background: isActive('/apply') ? 'rgba(99, 102, 241, 0.2)' : 'transparent',
          border: isActive('/apply') ? '1px solid rgba(99, 102, 241, 0.4)' : '1px solid transparent',
          transition: 'all 0.2s ease',
        }}>
          <FileText size={16} /> Submit Application
        </Link>

        <Link to="/admin" style={{
          display: 'flex',
          alignItems: 'center',
          gap: '6px',
          padding: '8px 16px',
          borderRadius: '12px',
          textDecoration: 'none',
          fontSize: '0.9rem',
          fontWeight: '600',
          color: isActive('/admin') ? '#ffffff' : 'var(--text-muted)',
          background: isActive('/admin') ? 'rgba(99, 102, 241, 0.2)' : 'transparent',
          border: isActive('/admin') ? '1px solid rgba(99, 102, 241, 0.4)' : '1px solid transparent',
          transition: 'all 0.2s ease',
        }}>
          <ShieldAlert size={16} /> Admin Portal
        </Link>
      </div>

      {/* User Session Actions */}
      <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
        {user ? (
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
            <div style={{
              display: 'flex',
              alignItems: 'center',
              gap: '8px',
              padding: '6px 14px',
              borderRadius: '9999px',
              background: 'rgba(255, 255, 255, 0.08)',
              border: '1px solid var(--border-glass)',
              fontSize: '0.85rem',
            }}>
              <User size={14} color="#818cf8" />
              <span style={{ fontWeight: '600', color: '#f8fafc' }}>{user.name || user.email}</span>
              {user.isAdmin && (
                <span style={{
                  fontSize: '0.65rem',
                  padding: '2px 6px',
                  background: '#6366f1',
                  color: '#ffffff',
                  borderRadius: '4px',
                  fontWeight: '700',
                }}>
                  ADMIN
                </span>
              )}
            </div>

            <button
              onClick={() => {
                handleLogout();
                navigate('/login');
              }}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '6px',
                padding: '8px 14px',
                borderRadius: '12px',
                background: 'rgba(244, 63, 94, 0.15)',
                border: '1px solid rgba(244, 63, 94, 0.3)',
                color: '#f87171',
                fontSize: '0.85rem',
                fontWeight: '600',
                cursor: 'pointer',
                transition: 'all 0.2s ease',
              }}
            >
              <LogOut size={15} /> Logout
            </button>
          </div>
        ) : (
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
            <Link to="/login" className="btn-secondary" style={{ padding: '8px 18px', fontSize: '0.88rem' }}>
              Sign In
            </Link>
            <Link to="/signup" className="btn-primary" style={{ padding: '8px 18px', fontSize: '0.88rem' }}>
              Get Started
            </Link>
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
