import React, { useState, useEffect } from 'react';
import { User, Award, Terminal, Shield, Star, Clock } from 'lucide-react';
import roomsData from '../../data/rooms.json';
import './Profile.css';

const Profile = () => {
  const [completedIds, setCompletedIds] = useState([]);
  const [stats, setStats] = useState([]);
  const [rank, setRank] = useState('Novice');
  const [points, setPoints] = useState(0);
  const [lastActivity, setLastActivity] = useState(null);

  useEffect(() => {
    const completed = JSON.parse(localStorage.getItem('completed_rooms') || '[]');
    const profileData = JSON.parse(localStorage.getItem('user_profile') || '{}');
    setCompletedIds(completed);
    setLastActivity(profileData.last_updated ? new Date(profileData.last_updated).toLocaleDateString() : 'None');

    // Calculate dynamic stats
    let totalPoints = 0;
    const pointSystem = {
      'easy': 100,
      'medium': 250,
      'hard': 500,
      'expert': 1000
    };

    completed.forEach(id => {
      const room = roomsData.find(r => r.id === id);
      if (room) {
        totalPoints += pointSystem[room.difficulty.toLowerCase()] || 0;
      }
    });

    setPoints(totalPoints);

    // Determine Rank
    if (totalPoints >= 2000) setRank('Shadow Elite');
    else if (totalPoints >= 1000) setRank('Security Specialist');
    else if (totalPoints >= 500) setRank('Hacker');
    else if (totalPoints >= 100) setRank('Apprentice');
    else setRank('Novice');

    setStats([
      { label: 'Rooms Completed', value: completed.length.toString(), icon: <Shield size={20} /> },
      { label: 'Total Points', value: totalPoints.toLocaleString(), icon: <Star size={20} /> },
      { label: 'Current Rank', value: totalPoints >= 2000 ? 'Shadow Elite' : totalPoints >= 1000 ? 'Specialist' : totalPoints >= 500 ? 'Hacker' : 'Novice', icon: <Award size={20} /> }
    ]);
  }, []);

  return (
    <div className="profile-page">
      <div className="profile-hero">
        <div className="avatar-placeholder" style={{ border: points >= 1000 ? '3px solid #f2cc60' : '3px solid #30363d' }}>
          <User size={60} color={points >= 1000 ? '#f2cc60' : '#8b949e'} />
        </div>
        <h2>Shadow_Guest</h2>
        <div style={{ display: 'flex', gap: '10px', alignItems: 'center', justifyContent: 'center', marginTop: '5px' }}>
          <span className="rank-badge" style={{ 
            background: points >= 1000 ? 'rgba(242, 204, 96, 0.1)' : 'rgba(56, 139, 253, 0.1)',
            color: points >= 1000 ? '#f2cc60' : '#58a6ff',
            padding: '4px 12px',
            borderRadius: '20px',
            fontSize: '12px',
            fontWeight: 'bold',
            border: points >= 1000 ? '1px solid #f2cc60' : '1px solid #1f6feb'
          }}>
            {rank}
          </span>
        </div>
      </div>

      <div className="stats-grid">
        {stats.map((stat, idx) => (
          <div key={idx} className="stat-card">
            <div className="stat-icon" style={{ color: idx === 1 ? '#f2cc60' : '#58a6ff' }}>{stat.icon}</div>
            <div className="stat-info">
              <span className="stat-value">{stat.value}</span>
              <span className="stat-label">{stat.label}</span>
            </div>
          </div>
        ))}
      </div>

      <div style={{ marginTop: '20px', padding: '15px', background: '#161b22', borderRadius: '8px', border: '1px solid #30363d', display: 'flex', alignItems: 'center', gap: '10px' }}>
          <Clock size={16} color="#8b949e" />
          <span style={{ fontSize: '13px', color: '#8b949e' }}>Last activity recorded on: </span>
          <span style={{ fontSize: '13px', color: '#58a6ff', fontWeight: 'bold' }}>{lastActivity || 'No missions completed yet'}</span>
      </div>

      <div className="achievements-section">
        <h3>Room Progress</h3>
        <div className="achievements-list">
          {roomsData.map(room => {
            const isCompleted = completedIds.includes(room.id);
            return (
              <div key={room.id} className={`achievement-item ${isCompleted ? '' : 'locked'}`}>
                <div style={{ 
                    width: '40px', 
                    height: '40px', 
                    borderRadius: '8px', 
                    background: isCompleted ? 'rgba(56, 139, 253, 0.1)' : '#161b22',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    color: isCompleted ? '#58a6ff' : '#484f58'
                }}>
                    <Terminal size={20} />
                </div>
                <div className="achievement-info">
                  <h4 style={{ color: isCompleted ? '#e6edf3' : '#8b949e' }}>{room.title}</h4>
                  <p>{isCompleted ? 'Flag Captured' : 'Incomplete'}</p>
                </div>
                {isCompleted && (
                  <div style={{ marginLeft: 'auto', color: '#3fb950', display: 'flex', alignItems: 'center', gap: '5px', fontSize: '12px' }}>
                    <Shield size={14} /> +{room.difficulty === 'Easy' ? '100' : room.difficulty === 'Medium' ? '250' : room.difficulty === 'Hard' ? '500' : '1000'} PTS
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default Profile;
