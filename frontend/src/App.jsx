import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate, Link } from 'react-router-dom';
import Login from './components/Login';
import Register from './components/Register';
import Dashboard from './components/Dashboard';
import { LogOut, GraduationCap } from 'lucide-react';

function App() {
  const [isAuth, setIsAuth] = useState(!!localStorage.getItem('token'));

  const handleLogout = () => {
    localStorage.removeItem('token');
    setIsAuth(false);
  };

  return (
    <Router>
      <nav className="glass-card" style={{ borderRadius: 0, borderTop: 'none', borderLeft: 'none', borderRight: 'none', padding: '1rem 2rem' }}>
        <div className="container" style={{ padding: 0, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <Link to="/" style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', textDecoration: 'none', color: 'var(--text-main)' }}>
            <GraduationCap size={32} color="var(--primary)" />
            <h2 style={{ fontSize: '1.25rem', fontWeight: 800 }}>Edu<span style={{ color: 'var(--primary)' }}>Care</span></h2>
          </Link>
          <div className="flex" style={{ gap: '1rem' }}>
            {isAuth ? (
              <button onClick={handleLogout} className="btn btn-secondary">
                <LogOut size={18} /> Logout
              </button>
            ) : (
                <>
                    <Link to="/login" className="btn btn-secondary">Login</Link>
                    <Link to="/register" className="btn btn-primary">Join Now</Link>
                </>
            )}
          </div>
        </div>
      </nav>

      <Routes>
        <Route path="/login" element={!isAuth ? <Login setAuth={setIsAuth} /> : <Navigate to="/dashboard" />} />
        <Route path="/register" element={!isAuth ? <Register setAuth={setIsAuth} /> : <Navigate to="/dashboard" />} />
        <Route path="/dashboard" element={isAuth ? <Dashboard /> : <Navigate to="/login" />} />
        <Route path="/" element={<Navigate to={isAuth ? "/dashboard" : "/login"} />} />
      </Routes>
    </Router>
  );
}

export default App;
