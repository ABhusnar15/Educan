import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Navbar from './components/Navbar';
import HomePage from './pages/HomePage';
import LoginPage from './pages/LoginPage';
import SignupPage from './pages/SignupPage';
import ApplicationPage from './pages/ApplicationPage';
import AdminPage from './pages/AdminPage';

function App() {
  const [user, setUser] = useState(null);

  useEffect(() => {
    const savedUser = localStorage.getItem('stdapp_user');
    if (savedUser) {
      try {
        setUser(JSON.parse(savedUser));
      } catch (e) {
        localStorage.removeItem('stdapp_user');
      }
    }
  }, []);

  const handleLogout = () => {
    localStorage.removeItem('stdapp_token');
    localStorage.removeItem('stdapp_user');
    setUser(null);
  };

  return (
    <Router>
      {/* Background Animated Canvas */}
      <div className="bg-canvas">
        <div className="blob blob-1"></div>
        <div className="blob blob-2"></div>
        <div className="blob blob-3"></div>
      </div>

      {/* Navigation Header */}
      <Navbar user={user} handleLogout={handleLogout} />

      {/* Application Routing */}
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/login" element={<LoginPage setUser={setUser} />} />
        <Route path="/signup" element={<SignupPage />} />
        <Route path="/apply" element={<ApplicationPage />} />
        <Route path="/admin" element={<AdminPage user={user} />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </Router>
  );
}

export default App;
