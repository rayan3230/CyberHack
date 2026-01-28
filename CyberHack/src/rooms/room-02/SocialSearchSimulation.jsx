import React, { useState } from 'react';
import { Search, User, Globe, Mail, Phone, MapPin, Eye, ExternalLink } from 'lucide-react';

const SocialSearchSimulation = () => {
  const [query, setQuery] = useState('');
  const [results, setResults] = useState([]);
  const [profile, setProfile] = useState(null);

  const database = [
    {
      id: 1,
      name: "Markus 'Silencer' Thorne",
      handle: "@m_thorne_99",
      role: "Lead Developer, Apex Systems",
      location: "San Francisco, CA",
      bio: "Code. Coffee. Cyber. | My personal blog: th0rne-labs.internal.io",
      posts: [
        { id: 101, text: "Just pushed the new VFS update. Check the /admin/backups directory for the migration logs.", date: "2 days ago" },
        { id: 102, text: "Happy birthday to me! 27 years old today.", date: "5 days ago" }
      ],
      details: {
        email: "m.thorne@apex-corp.internal",
        phone: "+1 (555) 012-9921",
        interests: "Linux, Retro Gaming, Lockpicking"
      }
    },
    {
      id: 2,
      name: "Sarah Jenkins",
      handle: "@sjenkins_hr",
      role: "HR Manager",
      location: "London, UK",
      bio: "Recruiting the best talent.",
      posts: [],
      details: { email: "s.jenkins@globex.com" }
    }
  ];

  const handleSearch = (e) => {
    e.preventDefault();
    const filtered = database.filter(u => 
      u.name.toLowerCase().includes(query.toLowerCase()) || 
      u.handle.toLowerCase().includes(query.toLowerCase())
    );
    setResults(filtered);
    setProfile(null);
  };

  return (
    <div className="osint-container">
      <div className="osint-header">
        <Globe size={20} />
        <span>SocialGraph OSINT Engine</span>
      </div>
      
      <div className="osint-content">
        {!profile ? (
          <div className="search-view">
            <form onSubmit={handleSearch} className="search-box">
              <Search className="search-icon" size={18} />
              <input 
                type="text" 
                placeholder="Search by name, handle, or keyword..." 
                value={query}
                onChange={(e) => setQuery(e.target.value)}
              />
              <button type="submit">Gather Intelligence</button>
            </form>
            
            <div className="results-list">
              {results.length > 0 ? (
                results.map(user => (
                  <div key={user.id} className="result-item" onClick={() => setProfile(user)}>
                    <div className="result-info">
                      <strong>{user.name}</strong>
                      <span>{user.handle}</span>
                    </div>
                    <ExternalLink size={14} />
                  </div>
                ))
              ) : (
                <div className="empty-state">No records found. Try searching for "Thorne" or "Apex".</div>
              )}
            </div>
          </div>
        ) : (
          <div className="profile-view">
            <button className="back-btn" onClick={() => setProfile(null)}>← Back to Search</button>
            <div className="profile-header">
              <div className="profile-img">{(profile.name[0])}</div>
              <div className="profile-main">
                <h2>{profile.name}</h2>
                <p className="handle">{profile.handle}</p>
                <p className="role">{profile.role}</p>
              </div>
            </div>
            
            <div className="profile-body">
              <div className="profile-info-grid">
                <div className="info-card">
                  <MapPin size={16} />
                  <span>{profile.location}</span>
                </div>
                <div className="info-card">
                  <Mail size={16} />
                  <span>{profile.details.email}</span>
                </div>
                <div className="info-card">
                  <Phone size={16} />
                  <span>{profile.details.phone || "Private"}</span>
                </div>
              </div>
              
              <div className="profile-section">
                <h4>Biography</h4>
                <p>{profile.bio}</p>
              </div>
              
              <div className="profile-section">
                <h4>Recent Activity</h4>
                <div className="posts-list">
                  {profile.posts.map(post => (
                    <div key={post.id} className="post-item">
                      <p>{post.text}</p>
                      <small>{post.date}</small>
                    </div>
                  ))}
                  {profile.posts.length === 0 && <p className="empty-txt">No public activity.</p>}
                </div>
              </div>
            </div>
          </div>
        )}
      </div>

      <style>{`
        .osint-container {
          background: #fff;
          color: #333;
          border-radius: 8px;
          overflow: hidden;
          height: 550px;
          display: flex;
          flex-direction: column;
          box-shadow: 0 10px 30px rgba(0,0,0,0.2);
        }
        .osint-header {
          background: #1a73e8;
          color: white;
          padding: 10px 15px;
          display: flex;
          align-items: center;
          gap: 10px;
          font-weight: bold;
          font-size: 14px;
        }
        .osint-content { padding: 20px; flex: 1; overflow-y: auto; }
        
        .search-box {
          display: flex;
          gap: 10px;
          margin-bottom: 20px;
          background: #f1f3f4;
          padding: 8px;
          border-radius: 8px;
        }
        .search-box input {
          flex: 1;
          border: none;
          background: transparent;
          padding: 8px;
          font-size: 14px;
        }
        .search-box input:focus { outline: none; }
        .search-box button {
          background: #1a73e8;
          color: white;
          border: none;
          padding: 8px 15px;
          border-radius: 4px;
          cursor: pointer;
          font-weight: 500;
        }
        
        .results-list { display: flex; flex-direction: column; gap: 10px; }
        .result-item {
          padding: 15px;
          border: 1px solid #eee;
          border-radius: 8px;
          display: flex;
          justify-content: space-between;
          align-items: center;
          cursor: pointer;
          transition: background 0.2s;
        }
        .result-item:hover { background: #f8f9fa; }
        .result-info strong { display: block; font-size: 15px; }
        .result-info span { font-size: 13px; color: #666; }
        
        .profile-view .back-btn {
          border: none;
          background: none;
          color: #1a73e8;
          cursor: pointer;
          margin-bottom: 20px;
          font-weight: 500;
        }
        .profile-header { display: flex; gap: 20px; align-items: center; margin-bottom: 30px; }
        .profile-img {
          width: 80px;
          height: 80px;
          background: #e8f0fe;
          color: #1a73e8;
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 32px;
          font-weight: bold;
        }
        .profile-main h2 { margin: 0; font-size: 24px; }
        .handle { color: #666; font-family: monospace; }
        .role { color: #1a73e8; font-weight: 500; font-size: 14px; }
        
        .profile-info-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 10px; margin-bottom: 30px; }
        .info-card { 
          display: flex; 
          align-items: center; 
          gap: 10px; 
          background: #f8f9fa; 
          padding: 10px; 
          border-radius: 6px;
          font-size: 13px;
        }
        .profile-section { margin-bottom: 25px; }
        .profile-section h4 { border-bottom: 1px solid #eee; padding-bottom: 8px; margin-bottom: 12px; font-size: 14px; color: #555; }
        
        .post-item { 
          padding: 12px; 
          border-left: 3px solid #1a73e8; 
          background: #f8f9fa; 
          margin-bottom: 10px;
          border-radius: 0 4px 4px 0;
        }
        .post-item p { margin: 0 0 5px 0; font-size: 14px; line-height: 1.4; }
        .post-item small { color: #999; font-size: 11px; }
      `}</style>
    </div>
  );
};

export default SocialSearchSimulation;
