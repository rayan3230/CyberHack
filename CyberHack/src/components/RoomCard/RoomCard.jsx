import React from 'react';
import { Link } from 'react-router-dom';
import { Lock, Unlock, Shield, Zap, Target, Terminal } from 'lucide-react';
import './RoomCard.css';

const RoomCard = ({ room }) => {
  const getDifficultyColor = (difficulty) => {
    switch (difficulty.toLowerCase()) {
      case 'easy': return 'difficulty-easy';
      case 'medium': return 'difficulty-medium';
      case 'hard': return 'difficulty-hard';
      case 'expert': return 'difficulty-expert';
      default: return '';
    }
  };

  return (
    <div className={`room-card ${room.locked ? 'locked' : ''} ${room.completed ? 'completed' : ''}`}>
      <div className="room-card-header">
        <span className={`difficulty-badge ${getDifficultyColor(room.difficulty)}`}>
          {room.difficulty}
        </span>
        {room.completed ? (
          <span className="completed-stamp">COMPLETED</span>
        ) : (
          room.locked ? <Lock size={16} /> : <Unlock size={16} className="unlocked-icon" />
        )}
      </div>
      
      <div className="room-card-body">
        <div className="room-icon-main">
          {room.icon === 'linux' && <Terminal size={40} />}
          {room.icon === 'osint' && <Target size={40} />}
          {room.icon === 'security' && <Shield size={40} />}
          {room.icon === 'exploit' && <Zap size={40} />}
        </div>
        <h3 className="room-title">{room.title}</h3>
        <p className="room-description">{room.description}</p>
      </div>

      <div className="room-card-footer">
        {room.locked ? (
          <button className="btn-locked" disabled>Locked</button>
        ) : (
          <Link to={`/rooms/${room.id}`} className="btn-enter">
            Enter Room
          </Link>
        )}
      </div>
    </div>
  );
};

export default RoomCard;
