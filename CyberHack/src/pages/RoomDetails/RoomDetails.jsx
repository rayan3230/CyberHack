import React, { useState, useEffect, useMemo } from 'react';
import { useParams, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ChevronLeft, Flag, Shield, Terminal as TerminalIcon, AlertCircle, CheckCircle2 } from 'lucide-react';
import Terminal from '../../components/Terminal/Terminal';
import roomsData from '../../data/rooms.json';
import { roomsConfig } from '../../rooms/roomsConfig';
import Shell from '../../utils/shell';
import './RoomDetails.css';

const RoomDetails = () => {
  const { id } = useParams();
  const [room, setRoom] = useState(null);
  const [tasks, setTasks] = useState([]);
  const [showFlagInput, setShowFlagInput] = useState(false);
  const [flagInput, setFlagInput] = useState('');
  const [feedback, setFeedback] = useState({ show: false, success: false, message: '' });
  const [activeTab, setActiveTab] = useState('terminal'); // 'terminal' or 'website'
  const [hintsUnlocked, setHintsUnlocked] = useState(false);
  const [activeTerminals, setActiveTerminals] = useState([1]); // Array of terminal IDs: [1, 2, 3]
  const [activeTerminalIdx, setActiveTerminalIdx] = useState(1); // Currently visible terminal ID

  // Maintain separate Shell instances for each potential terminal
  // They share the same filesystem but have independent CWDs
  const shellInstances = useMemo(() => {
    // Create a base FS that will be shared among all 3 shell instances
    const sharedFS = JSON.parse(JSON.stringify(new Shell().fs)); 
    return {
      1: new Shell(sharedFS),
      2: new Shell(sharedFS),
      3: new Shell(sharedFS)
    };
  }, [id]);

  useEffect(() => {
    const foundRoom = roomsData.find(r => r.id === id);
    const config = roomsConfig[id];

    if (foundRoom && config) {
      setRoom(foundRoom);
      setTasks(config.tasks);
      
      // Initialize all shell instances for the specific room
      Object.values(shellInstances).forEach(sh => {
        sh.reset();
        if (config.env) {
          Object.entries(config.env).forEach(([path, content]) => {
            sh.setFile(path, content);
          });
        }
      });

      // Room specific logic (UI states, not file system)
      if (id === 'room-03') {
        // Hide hint by default for this room
        localStorage.removeItem('shadow_hints_unlocked');
        localStorage.removeItem('bank_auth_step');
        // Add a "hidden" cookie-like item in localStorage
        localStorage.setItem('bank_dev_access', 'false');
      }

      if (id === 'room-10') {
        localStorage.removeItem('apex_auth_step');
        localStorage.removeItem('apex_api_key');
      }
    }

    // Check for hints periodically or based on events
    const hintCheck = setInterval(() => {
      const isUnlocked = localStorage.getItem('shadow_hints_unlocked') === 'true';
      if (isUnlocked) {
        setHintsUnlocked(true);
      }

      const primaryShell = shellInstances[1];

      // Dynamic Task Progress for all rooms
      setTasks(prev => prev.map(t => {
        // Room 01: Linux
        if (id === 'room-01') {
           // We can track if they've checked certain files in shell
           if (t.id === 1 && primaryShell.cwd.includes('guest')) return { ...t, completed: true };
           if (t.id === 2 && isUnlocked) return { ...t, completed: true }; 
        }

        // Room 02: OSINT
        if (id === 'room-02') {
           const step = localStorage.getItem('room_02_step');
           if (t.id === 1 && step) return { ...t, completed: true };
           if (t.id === 2 && step) return { ...t, completed: true };
           if (t.id === 3 && step === 'completed') return { ...t, completed: true };
        }

        // Room 03: Banking
        if (id === 'room-03') {
          const authStep = localStorage.getItem('bank_auth_step');
          if (t.id === 1 && isUnlocked) return { ...t, completed: true };
          if (t.id === 2 && (authStep === '1' || authStep === '3')) return { ...t, completed: true };
          if (t.id === 3 && authStep === '3') return { ...t, completed: true };
        }

        // Room 04: SQLi
        if (id === 'room-04') {
            const sqlStep = localStorage.getItem('room_04_step');
            if (t.id === 1 && sqlStep) return { ...t, completed: true };
            if (t.id === 2 && sqlStep === 'completed') return { ...t, completed: true };
            if (t.id === 3 && sqlStep === 'completed') return { ...t, completed: true };
        }

        // Room 05: Auth Bypass
        if (id === 'room-05') {
            const roleStep = localStorage.getItem('room_05_step_role');
            const loginStep = localStorage.getItem('room_05_step_login');
            if (t.id === 1 && roleStep) return { ...t, completed: true };
            if (t.id === 2 && roleStep === 'completed') return { ...t, completed: true };
            if (t.id === 3 && loginStep === 'completed') return { ...t, completed: true };
        }

        // Room 06: Forensics
        if (id === 'room-06') {
            const decodeStep = localStorage.getItem('room_06_step_decode');
            if (t.id === 1 && isUnlocked) return { ...t, completed: true };
            if (t.id === 2 && decodeStep) return { ...t, completed: true };
            if (t.id === 3 && decodeStep === 'completed') return { ...t, completed: true };
        }

        // Room 07: XSS
        if (id === 'room-07') {
           const xssStep = localStorage.getItem('room_07_step_xss');
           if (t.id === 1 && isUnlocked) return { ...t, completed: true };
           if (t.id === 2 && xssStep) return { ...t, completed: true };
           if (t.id === 3 && xssStep === 'completed') return { ...t, completed: true };
        }

        // Room 08: API Abuse
        if (id === 'room-08') {
           const isAdmin = localStorage.getItem('room_08_isAdmin');
           const finalStep = localStorage.getItem('room_08_step_final');
           if (t.id === 1 && isAdmin) return { ...t, completed: true };
           if (t.id === 2 && isAdmin === 'true') return { ...t, completed: true };
           if (t.id === 3 && finalStep === 'completed') return { ...t, completed: true };
        }

        // Room 09: Phishing
        if (id === 'room-09') {
           const phishStep = localStorage.getItem('room_09_step');
           if (t.id === 1 && phishStep) return { ...t, completed: true };
           if (t.id === 2 && phishStep) return { ...t, completed: true };
           if (t.id === 3 && phishStep === 'completed') return { ...t, completed: true };
        }

        // Room 10: Apex API
        if (id === 'room-10') {
          const apexStep = localStorage.getItem('apex_auth_step');
          if (t.id === 1 && primaryShell.cwd.includes('guest')) return { ...t, completed: true };
          if (t.id === 2 && (apexStep === '3' || apexStep === '4')) return { ...t, completed: true };
          if (t.id === 3 && (apexStep === '3' || apexStep === '4')) return { ...t, completed: true };
          if (t.id === 4 && apexStep === '4') return { ...t, completed: true };
        }

        return t;
      }));
    }, 1000);

    return () => clearInterval(hintCheck);
  }, [id]);

  if (!room) return <div className="room-not-found">Room not found</div>;

  const currentConfig = roomsConfig[id];

  const handleFlagSubmit = (e) => {
    e.preventDefault();
    if (flagInput === currentConfig.flag) {
      setFeedback({ show: true, success: true, message: 'Correct flag! Room completed.' });
      setTasks(prev => prev.map(t => ({ ...t, completed: true })));
      
      // Persistence Logic: Unlock next room
      const completedRooms = JSON.parse(localStorage.getItem('completed_rooms') || '[]');
      if (!completedRooms.includes(id)) {
        completedRooms.push(id);
        localStorage.setItem('completed_rooms', JSON.stringify(completedRooms));

        // Explicit Profile Update for Persistence
        const profile = JSON.parse(localStorage.getItem('user_profile') || '{"points": 0, "completed": 0, "rank": "Novice"}');
        const pointMap = { 'Easy': 100, 'Medium': 250, 'Hard': 500, 'Expert': 1000 };
        profile.points += pointMap[room.difficulty] || 0;
        profile.completed = completedRooms.length;
        if (profile.points >= 2000) profile.rank = 'Shadow Elite';
        else if (profile.points >= 1000) profile.rank = 'Specialist';
        else if (profile.points >= 500) profile.rank = 'Hacker';
        else profile.rank = 'Novice';
        
        profile.last_completed = room.title;
        profile.last_updated = new Date().toISOString();
        localStorage.setItem('user_profile', JSON.stringify(profile));
      }
    } else {
      setFeedback({ show: true, success: false, message: 'Invalid flag. Try again.' });
    }
    setTimeout(() => setFeedback(prev => ({ ...prev, show: false })), 3000);
  };

  return (
    <div className="room-details-page">
      <div className="container">
        <Link to="/rooms" className="back-link">
          <ChevronLeft size={18} />
          Back to Rooms
        </Link>

        <div className="room-header">
          <div className="room-info-main">
            <motion.h1 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
            >
              {[room.title]}
            </motion.h1>
            <div className="room-meta">
              <span className={`difficulty ${room.difficulty.toLowerCase()}`}>
                {room.difficulty}
              </span>
              <span className="objective">
                <Shield size={14} />
                Object: Capture the Flag
              </span>
            </div>
          </div>
          
          <div className="status-badge">
            {room.locked ? 'Locked' : 'In Progress'}
          </div>
        </div>

        <div className="room-layout">
          <div className="room-content">
            <section className="room-section">
              <h2>Story & Objective</h2>
              <p>{currentConfig.story}</p>
              <div className="scenario-box">
                <AlertCircle size={18} />
                <p><strong>Status:</strong> Use the interactive lab to complete the objectives listed below.</p>
              </div>
            </section>

            {currentConfig.component && (
              <section className="room-section lab-tabs">
                <div className="tab-buttons">
                  <div className="main-tabs">
                    <button 
                        className={activeTab === 'terminal' ? 'active' : ''} 
                        onClick={() => setActiveTab('terminal')}
                    >
                        <TerminalIcon size={16} />
                        Terminal
                    </button>
                    <button 
                        className={activeTab === 'website' ? 'active' : ''} 
                        onClick={() => setActiveTab('website')}
                    >
                        <Shield size={16} />
                        {currentConfig.componentName || "Live Lab"}
                    </button>
                  </div>

                  {activeTab === 'terminal' && (
                    <div className="terminal-multi-tabs">
                        {activeTerminals.map(id => (
                            <button 
                                key={id}
                                className={activeTerminalIdx === id ? 'active-terminal' : ''}
                                onClick={() => setActiveTerminalIdx(id)}
                            >
                                Terminal {id}
                            </button>
                        ))}
                        {activeTerminals.length < 3 && (
                            <button 
                                className="add-terminal"
                                onClick={() => {
                                    const nextId = activeTerminals.length + 1;
                                    setActiveTerminals([...activeTerminals, nextId]);
                                    setActiveTerminalIdx(nextId);
                                }}
                            >
                                +
                            </button>
                        )}
                    </div>
                  )}
                </div>
              </section>
            )}

            {!currentConfig.component && (
               <section className="room-section lab-tabs">
                   <div className="tab-buttons">
                    <div className="terminal-multi-tabs">
                        {activeTerminals.map(id => (
                            <button 
                                key={id}
                                className={activeTerminalIdx === id ? 'active-terminal' : ''}
                                onClick={() => setActiveTerminalIdx(id)}
                            >
                                Terminal {id}
                            </button>
                        ))}
                        {activeTerminals.length < 3 && (
                            <button 
                                className="add-terminal"
                                onClick={() => {
                                    const nextId = activeTerminals.length + 1;
                                    setActiveTerminals([...activeTerminals, nextId]);
                                    setActiveTerminalIdx(nextId);
                                }}
                            >
                                +
                            </button>
                        )}
                    </div>
                   </div>
               </section>
            )}

            {activeTab === 'website' && currentConfig.component ? (
              <section className="room-section custom-simulation">
                <currentConfig.component />
              </section>
            ) : (
              <section className="room-section terminal-lab">
                {activeTerminals.map(id => (
                    <div key={id} style={{ display: activeTerminalIdx === id ? 'block' : 'none', height: '100%' }}>
                        <Terminal 
                          interactive={true} 
                          title={`${room?.id}-term-${id}@shadow-labs: ~`} 
                          shell={shellInstances[id]}
                        />
                    </div>
                ))}
              </section>
            )}

            <section className="room-section">
              <h2>Tasks</h2>
              <div className="tasks-list">
                {tasks.map(task => (
                  <div key={task.id} className={`task-item ${task.completed ? 'completed' : ''}`}>
                    {task.completed ? <CheckCircle2 size={18} className="success-icon" /> : <div className="dot" />}
                    <span>{task.title}</span>
                  </div>
                ))}
              </div>
            </section>

            <section className="room-section flag-section">
              <h2>Submit Flag</h2>
              <form onSubmit={handleFlagSubmit} className="flag-form">
                <div className="input-group">
                  <Flag className="input-icon" size={18} />
                  <input 
                    type="text" 
                    placeholder="SHADOW_FLAG{...}" 
                    value={flagInput}
                    onChange={(e) => setFlagInput(e.target.value)}
                  />
                  <button type="submit">Submit</button>
                </div>
              </form>
              {feedback.show && (
                <motion.div 
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className={`feedback ${feedback.success ? 'success' : 'error'}`}
                >
                  {feedback.message}
                </motion.div>
              )}
            </section>
          </div>

          <div className="room-sidebar">
            <div className="sticky-sidebar">
              <h3>Room Intelligence</h3>
              <div className="sidebar-info">
                <h4>Hints</h4>
                <div className="hints-container">
                  {(id === 'room-03' && !hintsUnlocked) ? (
                    <div className="hints-locked">
                      <Shield size={24} />
                      <p>Hints are locked. Enumerate the web portal to unlock intelligence.</p>
                    </div>
                  ) : (
                    <ul className="hints">
                      {currentConfig.hints.map((hint, idx) => (
                        <li key={idx} dangerouslySetInnerHTML={{ __html: hint }} />
                      ))}
                    </ul>
                  )}
                </div>
              </div>
              
              <div className="sidebar-info">
                <h4>System Info</h4>
                <div className="system-stats">
                  <div className="stat"><span>Target IP:</span> 10.0.0.5</div>
                  <div className="stat"><span>OS:</span> ShadowOS v1.0</div>
                  <div className="stat"><span>Status:</span> <span className="active-dot"></span> Online</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default RoomDetails;
