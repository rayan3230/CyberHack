import React, { useState, useEffect } from 'react';
import RoomCard from '../../components/RoomCard/RoomCard';
import roomsData from '../../data/rooms.json';
import './Rooms.css';

const Rooms = () => {
  const [rooms, setRooms] = useState([]);
  const [filter, setFilter] = useState('all');

  useEffect(() => {
    const completedRooms = JSON.parse(localStorage.getItem('completed_rooms') || '[]');
    
    const updatedRooms = roomsData.map((room, index) => {
      // Room 1 is always unlocked
      if (index === 0) return { ...room, locked: false, completed: completedRooms.includes(room.id) };
      
      // Other rooms are unlocked if the previous room is completed
      const previousRoomId = roomsData[index - 1].id;
      const isUnlocked = completedRooms.includes(previousRoomId);
      
      return { 
        ...room, 
        locked: !isUnlocked, 
        completed: completedRooms.includes(room.id) 
      };
    });

    setRooms(updatedRooms);
  }, []);

  const filteredRooms = filter === 'all' 
    ? rooms 
    : rooms.filter(room => room.difficulty.toLowerCase() === filter);

  return (
    <div className="rooms-page">
      <header className="rooms-header">
        <h1>Challenge <span className="accent">Rooms</span></h1>
        <p>Test your skills in these hands-on simulations.</p>
        
        <div className="rooms-filters">
          <button 
            className={`filter-btn ${filter === 'all' ? 'active' : ''}`}
            onClick={() => setFilter('all')}
          >
            All
          </button>
          <button 
            className={`filter-btn ${filter === 'easy' ? 'active' : ''}`}
            onClick={() => setFilter('easy')}
          >
            Easy
          </button>
          <button 
            className={`filter-btn ${filter === 'medium' ? 'active' : ''}`}
            onClick={() => setFilter('medium')}
          >
            Medium
          </button>
          <button 
            className={`filter-btn ${filter === 'hard' ? 'active' : ''}`}
            onClick={() => setFilter('hard')}
          >
            Hard
          </button>
          <button 
            className={`filter-btn ${filter === 'expert' ? 'active' : ''}`}
            onClick={() => setFilter('expert')}
          >
            Expert
          </button>
        </div>
      </header>

      <div className="rooms-grid">
        {filteredRooms.map(room => (
          <RoomCard key={room.id} room={room} />
        ))}
      </div>
    </div>
  );
};

export default Rooms;
