import React, { useState, useEffect } from 'react';
import { Server, Globe, Shield, Code, Database, Lock, Terminal as TerminalIcon, Cpu, Zap, Activity } from 'lucide-react';

const ApexApiSimulation = () => {
    const [view, setView] = useState('browser'); // 'browser', 'docs', 'debug'
    const [page, setPage] = useState('landing'); // 'landing', 'login', 'dashboard'
    const [apiConsoleOutput, setApiConsoleOutput] = useState('Waiting for API requests...');
    const [cookies, setCookies] = useState({
        'session_id': 'apex_882910_guest',
        'auth_token': ''
    });
    const [localStorageData, setLocalStorageData] = useState({
        'api_endpoint': 'https://api.apex-corp.internal/v1',
        'debug_mode': 'false'
    });
    
    // Realistic API interaction simulation
    const runApiRequest = (method, endpoint, body = null) => {
        setApiConsoleOutput(`> ${method} ${endpoint}\nSending request...`);
        
        setTimeout(() => {
            const token = cookies.auth_token;

            if (endpoint.includes('/auth/login') && method === 'POST') {
                setApiConsoleOutput(`HTTP/1.1 401 Unauthorized\n\n{"error": "Legacy login disabled. Use JWT Token in 'auth_token' cookie."}`);
            } else if (endpoint.includes('/user/profile') && method === 'GET') {
                if (token === 'apex_jwt_ae88b12.c9912.88f1') {
                    setApiConsoleOutput(`HTTP/1.1 200 OK\n\n{"user": "dev_admin", "status": "active"}`);
                    localStorage.setItem('apex_auth_step', '3');
                } else {
                    setApiConsoleOutput(`HTTP/1.1 401 Unauthorized\n\n{"error": "Invalid or missing auth_token cookie"}`);
                }
            } else if (endpoint.includes('/system/export') && method === 'POST') {
                if (token === 'apex_jwt_ae88b12.c9912.88f1' && localStorageData.debug_mode === 'true') {
                    setApiConsoleOutput(`HTTP/1.1 200 OK\n\n{"status": "success", "flag": "SHADOW_FLAG{AP1_BR3ACH_M4ST3R_C0RP}"}`);
                    localStorage.setItem('apex_auth_step', '4');
                } else if (token !== 'apex_jwt_ae88b12.c9912.88f1') {
                    setApiConsoleOutput(`HTTP/1.1 401 Unauthorized\n\n{"error": "Unauthorized"}`);
                } else {
                    setApiConsoleOutput(`HTTP/1.1 403 Forbidden\n\n{"error": "System export requires debug_mode: true"}`);
                }
            } else {
                setApiConsoleOutput(`HTTP/1.1 404 Not Found\n\n{"error": "Endpoint not found"}`);
            }
        }, 800);
    };

    const updateCookie = (key, val) => {
        setCookies(prev => ({ ...prev, [key]: val }));
    };

    const handleLogin = (e) => {
        e.preventDefault();
        alert("SSO Gateway: Error 503. Access allowed via authorized Internal API tokens only.");
    };

    const toggleDebug = () => {
        const newState = localStorageData.debug_mode === 'true' ? 'false' : 'true';
        setLocalStorageData(prev => ({ ...prev, debug_mode: newState }));
    };

    return (
        <div className="apex-container">
            <div className="apex-top-bar">
                <div className="apex-status">
                    <Activity size={14} className="pulse" />
                    <span>APEX CORE: INTERNAL ACCESS ONLY</span>
                </div>
                <div className="apex-nav-tabs">
                    <button className={view === 'browser' ? 'active' : ''} onClick={() => setView('browser')}>
                        <Globe size={14} /> Public Portal
                    </button>
                    <button className={view === 'docs' ? 'active' : ''} onClick={() => setView('docs')}>
                        <Code size={14} /> API Docs
                    </button>
                    <button className={view === 'debug' ? 'active' : ''} onClick={() => setView('debug')}>
                        <Shield size={14} /> Dev Tools
                    </button>
                </div>
            </div>

            <div className="apex-main-content">
                {view === 'browser' && (
                    <div className="browser-simulation">
                        <div className="apex-hero">
                            <Zap className="hero-logo" size={48} />
                            <h1>Apex Internal Systems</h1>
                            <p>Global infrastructure for the next generation.</p>
                        </div>
                        <div className="login-form-wrapper">
                            <form className="apex-form" onSubmit={handleLogin}>
                                <h3>Corporate SSO Login</h3>
                                <input type="text" placeholder="Employee Email" disabled />
                                <input type="password" placeholder="Password" disabled />
                                <button type="submit">Sign In</button>
                                <p className="error-note">Legacy login disabled. Please use the API Gateway for development tasks.</p>
                            </form>
                        </div>
                    </div>
                )}

                {view === 'docs' && (
                    <div className="api-docs-view">
                        <div className="docs-sidebar">
                            <h4>Endpoints</h4>
                            <ul>
                                <li onClick={() => runApiRequest('POST', '/auth/login')}>POST /auth/login</li>
                                <li onClick={() => runApiRequest('GET', '/user/profile')}>GET /user/profile</li>
                                <li onClick={() => runApiRequest('POST', '/system/export')}>POST /system/export</li>
                            </ul>
                        </div>
                        <div className="docs-main">
                            <div className="api-console">
                                <div className="console-header">API Console v2.4</div>
                                <pre className="console-body">{apiConsoleOutput}</pre>
                            </div>
                        </div>
                    </div>
                )}

                {view === 'debug' && (
                    <div className="debug-view">
                        <div className="debug-section">
                            <h4>Cookie Manager (Browser Context)</h4>
                            <table className="debug-table">
                                <thead><tr><th>Key</th><th>Value (Editable)</th></tr></thead>
                                <tbody>
                                    {Object.entries(cookies).map(([k, v]) => (
                                        <tr key={k}>
                                            <td>{k}</td>
                                            <td>
                                                <input 
                                                    type="text" 
                                                    value={v} 
                                                    onChange={(e) => updateCookie(k, e.target.value)}
                                                    placeholder="Paste token here..."
                                                    className="inline-edit"
                                                />
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                        <div className="debug-section">
                            <h4>Local Storage Config</h4>
                            <table className="debug-table">
                                <thead><tr><th>Key</th><th>Value</th><th>Action</th></tr></thead>
                                <tbody>
                                    <tr>
                                        <td>api_endpoint</td>
                                        <td>{localStorageData.api_endpoint}</td>
                                        <td>-</td>
                                    </tr>
                                    <tr>
                                        <td>debug_mode</td>
                                        <td><span className={localStorageData.debug_mode === 'true' ? 'text-green' : 'text-red'}>{localStorageData.debug_mode}</span></td>
                                        <td><button onClick={toggleDebug} className="action-btn">Toggle</button></td>
                                    </tr>
                                    {localStorage.getItem('apex_api_key') && (
                                         <tr className="found-key">
                                            <td>X-API-KEY</td>
                                            <td>{localStorage.getItem('apex_api_key')}</td>
                                            <td>Stored</td>
                                        </tr>
                                    )}
                                </tbody>
                            </table>
                            <p className="debug-hint">Note: System exports are only allowed when <code>debug_mode</code> is <code>true</code>.</p>
                        </div>
                    </div>
                )}
            </div>

            <style>{`
                .apex-container {
                    background: #050505;
                    color: #e0e0e0;
                    border: 1px solid #333;
                    border-radius: 8px;
                    overflow: hidden;
                    display: flex;
                    flex-direction: column;
                    height: 550px;
                    font-family: 'Inter', system-ui, sans-serif;
                }
                .apex-top-bar {
                    background: #111;
                    padding: 0 15px;
                    display: flex;
                    justify-content: space-between;
                    align-items: center;
                    height: 45px;
                    border-bottom: 1px solid #222;
                }
                .apex-status {
                    display: flex;
                    align-items: center;
                    gap: 8px;
                    font-size: 10px;
                    color: #00ff41;
                    font-weight: bold;
                    letter-spacing: 1px;
                }
                .pulse { animation: blink 2s infinite; }
                @keyframes blink { 0%, 100% { opacity: 1; } 50% { opacity: 0.3; } }
                
                .apex-nav-tabs { display: flex; height: 100%; }
                .apex-nav-tabs button {
                    background: transparent;
                    border: none;
                    color: #888;
                    padding: 0 15px;
                    font-size: 12px;
                    cursor: pointer;
                    display: flex;
                    align-items: center;
                    gap: 6px;
                    transition: all 0.2s;
                    border-bottom: 2px solid transparent;
                }
                .apex-nav-tabs button:hover { color: #fff; background: #1a1a1a; }
                .apex-nav-tabs button.active {
                    color: #00ff41;
                    border-bottom-color: #00ff41;
                    background: #0a1f0a;
                }

                .apex-main-content { flex: 1; overflow-y: auto; padding: 20px; }
                
                .apex-hero { text-align: center; margin-bottom: 30px; }
                .hero-logo { color: #00ff41; margin-bottom: 15px; }
                .apex-hero h1 { font-size: 24px; color: #fff; }
                .apex-hero p { color: #666; font-size: 14px; }
                
                .login-form-wrapper { width: 100%; max-width: 350px; margin: 0 auto; }
                .apex-form {
                    background: #111;
                    padding: 25px;
                    border-radius: 8px;
                    border: 1px solid #222;
                }
                .apex-form h3 { margin-bottom: 20px; font-size: 16px; text-align: center; }
                .apex-form input {
                    width: 100%;
                    padding: 10px;
                    margin-bottom: 12px;
                    background: #050505;
                    border: 1px solid #333;
                    border-radius: 4px;
                    color: #fff;
                }
                .apex-form button {
                    width: 100%;
                    padding: 10px;
                    background: #333;
                    color: #fff;
                    border: none;
                    border-radius: 4px;
                    cursor: not-allowed;
                    font-weight: bold;
                }
                .error-note { margin-top: 15px; color: #ff3e3e; font-size: 11px; text-align: center; }

                .api-docs-view { display: flex; gap: 20px; height: 100%; }
                .docs-sidebar { width: 180px; border-right: 1px solid #222; }
                .docs-sidebar h4 { font-size: 12px; color: #888; margin-bottom: 15px; text-transform: uppercase; }
                .docs-sidebar ul { list-style: none; }
                .docs-sidebar li {
                    padding: 8px 0;
                    font-size: 12px;
                    cursor: pointer;
                    color: #00ff41;
                    font-family: monospace;
                }
                .docs-sidebar li:hover { text-decoration: underline; }
                
                .api-console { flex: 1; background: #000; border-radius: 4px; display: flex; flex-direction: column; height: 350px; }
                .console-header { background: #1a1a1a; padding: 5px 12px; font-size: 11px; color: #888; }
                .console-body { 
                    flex: 1; 
                    padding: 15px; 
                    font-family: monospace; 
                    font-size: 13px; 
                    color: #00ff41; 
                    overflow-y: auto; 
                    white-space: pre-wrap;
                }

                .debug-view { display: flex; flex-direction: column; gap: 30px; }
                .debug-section h4 { font-size: 14px; margin-bottom: 15px; color: #fff; }
                .debug-table { width: 100%; border-collapse: collapse; }
                .debug-table th, .debug-table td {
                    padding: 10px;
                    border: 1px solid #222;
                    text-align: left;
                    font-size: 12px;
                }
                .debug-table th { background: #111; color: #888; }
                .truncate { max-width: 200px; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; color: #00ff41; }
                .text-green { color: #00ff41; font-weight: bold; }
                .text-red { color: #ff3e3e; font-weight: bold; }
                .action-btn { background: #333; border: none; padding: 4px 8px; color: #fff; cursor: pointer; border-radius: 3px; font-size: 10px; }
                .found-key { background: #0a1f0a; }
                .debug-hint { font-size: 11px; color: #666; font-style: italic; margin-top: 10px; }
                .inline-edit {
                    background: transparent;
                    border: 1px dashed #444;
                    color: #00ff41;
                    width: 100%;
                    padding: 4px;
                    font-family: monospace;
                    font-size: 12px;
                }
                .inline-edit:focus {
                    outline: none;
                    border-color: #00ff41;
                    background: #001100;
                }
            `}</style>
        </div>
    );
};

export default ApexApiSimulation;
