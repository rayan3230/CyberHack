import React, { useState } from 'react';
import { Network, Database, Send, Code, AlertTriangle, CheckCircle2, User, Lock, Terminal, ShieldCheck } from 'lucide-react';

const APIAbuseSimulation = () => {
  const [activeTab, setActiveTab] = useState('docs');
  const [method, setMethod] = useState('GET');
  const [endpoint, setEndpoint] = useState('/api/v1/profile/me');
  const [payload, setPayload] = useState('{\n  "username": "guest_user",\n  "email": "guest@apex.corp"\n}');
  const [response, setResponse] = useState(null);
  const [isLoading, setIsLoading] = useState(false);

  const FLAG = "SHADOW_FLAG{M4SS_ASS1GNM3NT_OW4SP}";

  const endpoints = [
    { path: '/api/v1/profile/me', method: 'GET', desc: 'Get current user profile' },
    { path: '/api/v1/profile/update', method: 'POST', desc: 'Update user profile data' },
    { path: '/api/v1/admin/debug', method: 'GET', desc: 'Internal debug info (Admin Only)' }
  ];

  const handleSendRequest = () => {
    setIsLoading(true);
    setResponse(null);

    setTimeout(() => {
      setIsLoading(false);
      
      if (endpoint === '/api/v1/profile/me') {
        setResponse({
          status: 200,
          data: {
            id: 4021,
            username: "guest_user",
            email: "guest@apex.corp",
            is_admin: false,
            created_at: "2023-11-15T10:00:00Z"
          }
        });
      } else if (endpoint === '/api/v1/profile/update' && method === 'POST') {
        try {
          const body = JSON.parse(payload);
          if (body.is_admin === true) {
            setResponse({
              status: 200,
              message: "Profile updated successfully. Administrative privileges granted.",
              user: { ...body, id: 4021 }
            });
            localStorage.setItem('room_08_isAdmin', 'true');
          } else {
            setResponse({
              status: 200,
              message: "Profile updated successfully.",
              user: { ...body, id: 4021, is_admin: false }
            });
          }
        } catch (e) {
          setResponse({ status: 400, error: "Invalid JSON payload" });
        }
      } else if (endpoint === '/api/v1/admin/debug') {
        const isAdmin = localStorage.getItem('room_08_isAdmin') === 'true';
        if (isAdmin) {
          setResponse({
            status: 200,
            system_status: "HEALTHY",
            secret_key: "APEX_MASTER_KEY",
            flag: FLAG
          });
          localStorage.setItem('room_08_step_final', 'completed');
        } else {
          setResponse({
            status: 403,
            error: "Forbidden",
            message: "Access restricted to accounts with 'is_admin' property."
          });
        }
      } else {
        setResponse({ status: 404, error: "Endpoint not found" });
      }
    }, 800);
  };

  return (
    <div className="simulation-container" style={{
      background: '#0d1117',
      color: '#e6edf3',
      height: '100%',
      display: 'flex',
      flexDirection: 'column',
      fontFamily: 'monospace'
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
          onClick={() => setActiveTab('docs')}
          style={{
            background: activeTab === 'docs' ? '#1f6feb' : 'transparent',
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
          <Code size={16} /> API Docs
        </button>
        <button 
          onClick={() => setActiveTab('client')}
          style={{
            background: activeTab === 'client' ? '#1f6feb' : 'transparent',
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
          <Network size={16} /> API Client
        </button>
      </div>

      <div style={{ flex: 1, padding: '20px', overflowY: 'auto', display: 'flex', gap: '20px' }}>
        {activeTab === 'docs' ? (
          <div style={{ width: '100%' }}>
            <h3>Internal API Documentation (v1.0)</h3>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '15px', marginTop: '20px' }}>
                {endpoints.map(ep => (
                    <div key={ep.path} style={{ background: '#161b22', border: '1px solid #30363d', borderRadius: '8px', padding: '15px' }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '10px' }}>
                            <span style={{ 
                                background: ep.method === 'GET' ? '#238636' : '#9a6700', 
                                padding: '2px 6px', 
                                borderRadius: '4px', 
                                fontSize: '11px', 
                                fontWeight: 'bold' 
                            }}>{ep.method}</span>
                            <code style={{ fontSize: '14px', color: '#58a6ff' }}>{ep.path}</code>
                        </div>
                        <p style={{ margin: 0, fontSize: '13px', color: '#8b949e' }}>{ep.desc}</p>
                    </div>
                ))}
            </div>
            
            <div style={{ marginTop: '30px', padding: '15px', background: 'rgba(242, 204, 96, 0.05)', border: '1px solid rgba(242, 204, 96, 0.2)', borderRadius: '8px' }}>
                <h4 style={{ margin: '0 0 10px 0', color: '#f2cc60', display: 'flex', alignItems: 'center', gap: '8px' }}>
                    <AlertTriangle size={16} /> Note on Mass Assignment
                </h4>
                <p style={{ margin: 0, fontSize: '12px', color: '#8b949e' }}>
                    The <code>/update</code> endpoint accepts a JSON object and binds it directly to the User model. 
                    Ensure only permitted fields (username, email) are sent in the request body.
                </p>
            </div>
          </div>
        ) : (
          <div style={{ display: 'flex', width: '100%', gap: '20px' }}>
            <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: '15px' }}>
                <div style={{ background: '#161b22', padding: '15px', borderRadius: '8px', border: '1px solid #30363d' }}>
                    <div style={{ display: 'flex', gap: '10px', marginBottom: '15px' }}>
                        <select 
                            value={method}
                            onChange={(e) => setMethod(e.target.value)}
                            style={{ background: '#0d1117', border: '1px solid #30363d', color: '#e6edf3', padding: '8px', borderRadius: '4px' }}
                        >
                            <option>GET</option>
                            <option>POST</option>
                            <option>PUT</option>
                            <option>DELETE</option>
                        </select>
                        <input 
                            type="text" 
                            value={endpoint}
                            onChange={(e) => setEndpoint(e.target.value)}
                            style={{ flex: 1, background: '#0d1117', border: '1px solid #30363d', color: '#58a6ff', padding: '8px', borderRadius: '4px' }}
                        />
                        <button 
                            onClick={handleSendRequest}
                            disabled={isLoading}
                            style={{ 
                                background: '#1f6feb', 
                                border: 'none', 
                                color: 'white', 
                                padding: '8px 20px', 
                                borderRadius: '4px', 
                                fontWeight: 'bold', 
                                cursor: 'pointer',
                                display: 'flex',
                                alignItems: 'center',
                                gap: '8px'
                            }}
                        >
                            <Send size={14} /> Send
                        </button>
                    </div>

                    <label style={{ display: 'block', fontSize: '12px', color: '#8b949e', marginBottom: '8px' }}>Request Body (JSON)</label>
                    <textarea 
                        value={payload}
                        onChange={(e) => setPayload(e.target.value)}
                        style={{
                            width: '100%',
                            height: '150px',
                            background: '#0d1117',
                            border: '1px solid #30363d',
                            borderRadius: '4px',
                            color: '#e6edf3',
                            padding: '10px',
                            resize: 'none',
                            fontSize: '13px'
                        }}
                    />
                </div>
            </div>

            <div style={{ flex: 1, display: 'flex', flexDirection: 'column' }}>
                <div style={{ 
                    flex: 1, 
                    background: '#010409', 
                    borderRadius: '8px', 
                    border: '1px solid #30363d', 
                    display: 'flex', 
                    flexDirection: 'column' 
                }}>
                    <div style={{ padding: '8px 15px', background: '#161b22', borderBottom: '1px solid #30363d', fontSize: '12px', display: 'flex', justifyContent: 'space-between' }}>
                        <span>Response Output</span>
                        {response && (
                            <span style={{ color: response.status === 200 ? '#3fb950' : '#f85149' }}>
                                STATUS: {response.status}
                            </span>
                        )}
                    </div>
                    <div style={{ flex: 1, padding: '15px', overflowY: 'auto' }}>
                        {isLoading ? (
                            <div style={{ textAlign: 'center', marginTop: '50px', color: '#8b949e' }}>
                                <RefreshCcw size={32} className="spin" />
                                <p>Processing request...</p>
                            </div>
                        ) : response ? (
                            <pre style={{ fontSize: '13px', color: '#e6edf3', margin: 0 }}>
                                {JSON.stringify(response, null, 2)}
                            </pre>
                        ) : (
                            <div style={{ textAlign: 'center', marginTop: '50px', color: '#8b949e' }}>
                                <Terminal size={32} />
                                <p>Send a request to see output</p>
                            </div>
                        )}
                    </div>
                </div>
            </div>
          </div>
        )}
      </div>

      <div style={{ padding: '10px 20px', background: '#161b22', borderTop: '1px solid #30363d', display: 'flex', justifyContent: 'space-between', fontSize: '11px', color: '#8b949e' }}>
        <div style={{ display: 'flex', gap: '15px' }}>
          <span style={{ display: 'flex', alignItems: 'center', gap: '5px' }}>
            <Database size={12} /> Connected: SQL_CORE_DB
          </span>
          <span style={{ display: 'flex', alignItems: 'center', gap: '5px' }}>
            <Lock size={12} /> Auth: Bearer_Token
          </span>
        </div>
      </div>
      
      <style>{`
        .spin { animation: spin 1s linear infinite; }
        @keyframes spin { from { transform: rotate(0deg); } to { transform: rotate(360deg); } }
      `}</style>
    </div>
  );
};

const RefreshCcw = ({ size, className }) => (
    <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
        <path d="M21 12a9 9 0 0 0-9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"></path>
        <path d="M3 3v5h5"></path>
        <path d="M3 12a9 9 0 0 0 9 9 9.75 9.75 0 0 0 6.74-2.74L21 16"></path>
        <path d="M16 16h5v5"></path>
    </svg>
);

export default APIAbuseSimulation;
