import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Terminal, Lightbulb, Grid, User, Shield } from 'lucide-react';
import './Navbar.css';

const Navbar = () => {
  const [points, setPoints] = useState(0);
  const location = useLocation();

  useEffect(() => {
    // Update points whenever the route changes (or on interval)
    const updateStats = () => {
      const profile = JSON.parse(localStorage.getItem('user_profile') || '{"points": 0}');
      setPoints(profile.points || 0);
    };

    updateStats();
    window.addEventListener('storage', updateStats);
    
    // Also poll slightly for local changes that don't trigger storage event in same window
    const interval = setInterval(updateStats, 2000);
    
    return () => {
      window.removeEventListener('storage', updateStats);
      clearInterval(interval);
    };
  }, [location]);

  return (
    <nav className="navbar">
      <div className="navbar-container container">
        <div className="navbar-logo">
          <Link to="/" className="logo-container">
            <Terminal className="logo-icon" size={24} />
            <span className="logo-text">Shadow<span className="accent">Labs</span></span>
          </Link>
        </div>
        
        <div style={{ marginLeft: 'auto', marginRight: '20px', display: 'flex', alignItems: 'center', gap: '8px', background: '#161b22', padding: '4px 12px', borderRadius: '20px', border: '1px solid #30363d' }}>
            <Shield size={14} color="#f2cc60" />
            <span style={{ fontSize: '13px', fontWeight: 'bold', color: '#f2cc60' }}>{points.toLocaleString()} XP</span>
        </div>

        <ul className="navbar-links">
          <li>
            <Link to="/learn" className="nav-link">
              <Lightbulb size={18} />
              <span>Learn</span>
            </Link>
          </li>
          <li>
            <Link to="/rooms" className="nav-link">
              <Grid size={18} />
              <span>Rooms</span>
            </Link>
          </li>
          <li>
            <Link to="/profile" className="nav-link">
              <User size={18} />
              <span>Profile</span>
            </Link>
          </li>
        </ul>
      </div>
    </nav>
  );
};

export default Navbar;
