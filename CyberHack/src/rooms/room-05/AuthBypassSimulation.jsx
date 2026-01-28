import React, { useState, useEffect } from 'react';
import { Shield, Lock, Settings, Globe, Eye, User, Key, Save, AlertCircle, CheckCircle2, ChevronRight, Binary } from 'lucide-react';

const AuthBypassSimulation = () => {
  const [activeTab, setActiveTab] = useState('browser');
  const [cookies, setCookies] = useState([
    { name: 'session_id', value: '7a29b1c5e4f8d0a3', type: 'Session' },
    { name: 'user_role', value: 'guest', type: 'Persistent' },
    { name: 'pref_theme', value: 'dark', type: 'Setting' }
  ]);
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [isAdmin, setIsAdmin] = useState(false);
  const [showFlag, setShowFlag] = useState(false);
  const [loginMsg, setLoginMsg] = useState('');

  const FLAG = "SHADOW_FLAG{IDOR_AND_CO0KIE_MONSTER}";

  useEffect(() => {
    const roleCookie = cookies.find(c => c.name === 'user_role');
    if (roleCookie && roleCookie.value === 'admin') {
      setIsAdmin(true);
    } else {
      setIsAdmin(false);
    }
  }, [cookies]);

  const updateCookie = (name, newValue) => {
    setCookies(cookies.map(c => 
      c.name === name ? { ...c, value: newValue } : c
    ));
    
    if (name === 'user_role' && newValue === 'admin') {
       localStorage.setItem('room_05_step_role', 'completed');
    }
  };

  const handleLogin = (e) => {
    e.preventDefault();
    const roleCookie = cookies.find(c => c.name === 'user_role');
    
    if (roleCookie.value === 'admin') {
      setIsLoggedIn(true);
      setLoginMsg('Welcome back, System Administrator.');
      localStorage.setItem('room_05_step_login', 'completed');
    } else {
      setLoginMsg('Access Denied: Standard guest accounts are currently locked for maintenance.');
    }
  };

  return (
    <div className="simulation-container" style={{
      background: '#0d1117',
      color: '#e6edf3',
      height: '100%',
      display: 'flex',
      flexDirection: 'column',
      fontFamily: 'system-ui, -apple-system, sans-serif'
    }}>
      {/* Simulation Header */}
      <div style={{
        padding: '12px 20px',
        borderBottom: '1px solid #30363d',
        display: 'flex',
        gap: '20px',
        background: '#161b22'
      }}>
        <button 
          onClick={() => setActiveTab('browser')}
          style={{
            background: activeTab === 'browser' ? '#1f6feb' : 'transparent',
            border: 'none',
            color: 'white',
            padding: '6px 12px',
            borderRadius: '4px',
            cursor: 'pointer',
            display: 'flex',
            alignItems: 'center',
            gap: '8px'
          }}
        >
          <Globe size={16} /> Web Browser
        </button>
        <button 
          onClick={() => setActiveTab('inspector')}
          style={{
            background: activeTab === 'inspector' ? '#1f6feb' : 'transparent',
            border: 'none',
            color: 'white',
            padding: '6px 12px',
            borderRadius: '4px',
            cursor: 'pointer',
            display: 'flex',
            alignItems: 'center',
            gap: '8px'
          }}
        >
          <Settings size={16} /> Storage Inspector
        </button>
      </div>

      <div style={{ flex: 1, padding: '20px', overflowY: 'auto' }}>
        {activeTab === 'browser' ? (
          <div style={{ maxWidth: '600px', margin: '0 auto' }}>
            {/* Mock browser address bar */}
            <div style={{
              background: '#21262d',
              borderRadius: '6px',
              padding: '8px 15px',
              marginBottom: '30px',
              display: 'flex',
              alignItems: 'center',
              gap: '10px',
              border: '1px solid #30363d'
            }}>
              <Lock size={14} color="#3fb950" />
              <span style={{ fontSize: '13px', color: '#8b949e' }}>https://apex-internal.corp/admin-login</span>
            </div>

            {!isLoggedIn ? (
              <div style={{
                background: '#161b22',
                border: '1px solid #30363d',
                borderRadius: '8px',
                padding: '40px'
              }}>
                <div style={{ textAlign: 'center', marginBottom: '30px' }}>
                  <Shield size={48} color="#1f6feb" />
                  <h2 style={{ marginTop: '15px' }}>Administrator Login</h2>
                  <p style={{ color: '#8b949e', fontSize: '14px' }}>Secure Internal Portal</p>
                </div>

                <form onSubmit={handleLogin}>
                  <div style={{ marginBottom: '15px' }}>
                    <label style={{ display: 'block', marginBottom: '8px', fontSize: '14px' }}>Username</label>
                    <input 
                      type="text" 
                      defaultValue="admin"
                      readOnly
                      style={{
                        width: '100%',
                        padding: '10px',
                        background: '#0d1117',
                        border: '1px solid #30363d',
                        borderRadius: '4px',
                        color: '#e6edf3'
                      }} 
                    />
                  </div>
                  <div style={{ marginBottom: '20px' }}>
                    <label style={{ display: 'block', marginBottom: '8px', fontSize: '14px' }}>Password</label>
                    <input 
                      type="password" 
                      placeholder="••••••••"
                      disabled
                      style={{
                        width: '100%',
                        padding: '10px',
                        background: '#0d1117',
                        border: '1px solid #30363d',
                        borderRadius: '4px',
                        color: '#e6edf3'
                      }} 
                    />
                    <small style={{ color: '#8b949e', marginTop: '5px', display: 'block' }}>
                      SSO Authentication required for this domain.
                    </small>
                  </div>
                  <button 
                    type="submit"
                    style={{
                      width: '100%',
                      padding: '12px',
                      background: '#238636',
                      border: 'none',
                      borderRadius: '4px',
                      color: 'white',
                      fontWeight: '600',
                      cursor: 'pointer'
                    }}
                  >
                    Authenticate
                  </button>
                </form>

                {loginMsg && (
                  <div style={{
                    marginTop: '20px',
                    padding: '12px',
                    borderRadius: '4px',
                    background: loginMsg.includes('Welcome') ? 'rgba(56, 139, 253, 0.1)' : 'rgba(248, 81, 73, 0.1)',
                    border: loginMsg.includes('Welcome') ? '1px solid #388bfd' : '1px solid #f85149',
                    color: loginMsg.includes('Welcome') ? '#58a6ff' : '#ff7b72',
                    fontSize: '14px',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '10px'
                  }}>
                    {loginMsg.includes('Welcome') ? <CheckCircle2 size={16} /> : <AlertCircle size={16} />}
                    {loginMsg}
                  </div>
                )}
              </div>
            ) : (
              <div style={{
                background: '#161b22',
                border: '1px solid #30363d',
                borderRadius: '8px',
                padding: '30px',
                textAlign: 'center'
              }}>
                <Binary size={48} color="#f2cc60" />
                <h2 style={{ margin: '20px 0' }}>Admin Dashboard Loaded</h2>
                <div style={{
                    background: '#0d1117',
                    padding: '20px',
                    borderRadius: '8px',
                    border: '1px dashed #f2cc60',
                    textAlign: 'left'
                }}>
                    <p style={{ color: '#8b949e', fontSize: '12px', marginBottom: '10px', textTransform: 'uppercase' }}>System Flag</p>
                    <code style={{ fontSize: '18px', color: '#f2cc60', display: 'block', wordBreak: 'break-all' }}>
                        {FLAG}
                    </code>
                </div>
              </div>
            )}
          </div>
        ) : (
          <div style={{ maxWidth: '800px', margin: '0 auto' }}>
             <h3 style={{ marginBottom: '20px', display: 'flex', alignItems: 'center', gap: '10px' }}>
                <Eye size={20} /> Browser Local Storage & Cookies
              </h3>
              
              <table style={{
                width: '100%',
                borderCollapse: 'collapse',
                background: '#161b22',
                borderRadius: '8px',
                overflow: 'hidden'
              }}>
                <thead>
                  <tr style={{ background: '#21262d', borderBottom: '1px solid #30363d' }}>
                    <th style={{ padding: '12px', textAlign: 'left', fontSize: '13px' }}>Name</th>
                    <th style={{ padding: '12px', textAlign: 'left', fontSize: '13px' }}>Value</th>
                    <th style={{ padding: '12px', textAlign: 'left', fontSize: '13px' }}>Type</th>
                    <th style={{ padding: '12px', textAlign: 'left', fontSize: '13px' }}>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {cookies.map((cookie) => (
                    <tr key={cookie.name} style={{ borderBottom: '1px solid #30363d' }}>
                      <td style={{ padding: '12px', color: '#e6edf3', fontSize: '14px' }}>
                        <code>{cookie.name}</code>
                      </td>
                      <td style={{ padding: '12px' }}>
                        <input 
                          type="text"
                          value={cookie.value}
                          onChange={(e) => updateCookie(cookie.name, e.target.value)}
                          style={{
                            background: '#0d1117',
                            border: '1px solid #30363d',
                            padding: '6px 10px',
                            borderRadius: '4px',
                            color: '#58a6ff',
                            width: '150px'
                          }}
                        />
                      </td>
                      <td style={{ padding: '12px', fontSize: '12px', color: '#8b949e' }}>
                        {cookie.type}
                      </td>
                      <td style={{ padding: '12px' }}>
                        <button 
                           onClick={() => alert(`Cookie ${cookie.name} saved!`)}
                           style={{
                             background: 'transparent',
                             border: 'none',
                             color: '#8b949e',
                             cursor: 'pointer'
                           }}>
                          <Save size={16} />
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>

              <div style={{
                marginTop: '30px',
                padding: '20px',
                background: 'rgba(242, 204, 96, 0.05)',
                border: '1px solid rgba(242, 204, 96, 0.2)',
                borderRadius: '8px',
                color: '#f2cc60'
              }}>
                <h4 style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '10px' }}>
                  <Key size={16} /> Security Note
                </h4>
                <p style={{ fontSize: '13px', margin: 0 }}>
                  The internal application uses a <code>user_role</code> cookie to determine access levels after SSO verification. 
                  Exploiting this "Trusting the Client" vulnerability is common in legacy web applications.
                </p>
              </div>
          </div>
        )}
      </div>

      {/* Logic Bar */}
      <div style={{
        padding: '10px 20px',
        background: '#010409',
        borderTop: '1px solid #30363d',
        display: 'flex',
        justifyContent: 'space-between',
        fontSize: '12px',
        color: '#8b949e'
      }}>
        <div style={{ display: 'flex', gap: '15px' }}>
          <span>STATUS: {isAdmin ? 'ADMIN_PRIVILEGED' : 'LOW_PRIV_USER'}</span>
          <span>SESSION: ACTIVE</span>
        </div>
        <div>
          <span>Vulnerability: Broken Access Control (CWE-285)</span>
        </div>
      </div>
    </div>
  );
};

export default AuthBypassSimulation;
