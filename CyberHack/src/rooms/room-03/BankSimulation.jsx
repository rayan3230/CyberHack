import React, { useState, useEffect } from 'react';
import { Shield, Database, Lock, Terminal as TerminalIcon, Eye, Unlock, Download, AlertTriangle } from 'lucide-react';

const BankSimulation = () => {
  const [view, setView] = useState('page'); // 'page', 'storage', 'headers'
  const [page, setPage] = useState('login'); // 'login', 'memo', 'dashboard'
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [isLogged, setIsLogged] = useState(false);
  const [memoAccessed, setMemoAccessed] = useState(false);
  const [isUnlocked, setIsUnlocked] = useState(false);

  useEffect(() => {
    const check = setInterval(() => {
      setIsUnlocked(localStorage.getItem('shadow_hints_unlocked') === 'true');
    }, 1000);
    return () => clearInterval(check);
  }, []);

  const handleLogin = (e) => {
    e.preventDefault();
    if (username === 'admin' && password === 'Admin2026!') {
      setIsLogged(true);
      setPage('dashboard');
      setError('');
      localStorage.setItem('bank_auth_step', '3');
    } else {
      setError('Invalid credentials. Unauthorized access is logged.');
    }
  };

  const accessMemo = () => {
    setPage('memo');
    setMemoAccessed(true);
    localStorage.setItem('bank_auth_step', '1');
  };

  return (
    <div className="mock-browser">
      <div className="browser-header">
        <div className="browser-dots">
          <span></span><span></span><span></span>
        </div>
        <div className="browser-address">
          {page === 'login' ? 'https://bank-portal.local/login.php' : 
           page === 'memo' ? 'https://bank-portal.local/internal/memo-042.html' : 
           'https://bank-portal.local/admin/dashboard.php'}
        </div>
        <div className="browser-tabs-mini">
          <button className={view === 'page' ? 'active' : ''} onClick={() => setView('page')}><Eye size={12}/> View</button>
          <button className={view === 'headers' ? 'active' : ''} onClick={() => setView('headers')}><TerminalIcon size={12}/> Headers</button>
          <button className={view === 'storage' ? 'active' : ''} onClick={() => setView('storage')}><Database size={12}/> Storage</button>
        </div>
      </div>
      
      <div className="browser-content">
        {view === 'page' && (
          <div className="page-view">
            {page === 'login' && (
              <div className="bank-login-container">
                <div className="bank-logo">NATIONAL CYBER BANK</div>
                <form className="bank-login-box" onSubmit={handleLogin}>
                  <h3>Employee Portal</h3>
                  {error && <div className="login-error-msg">{error}</div>}
                  <div className="input-field">
                    <label>Username</label>
                    <input type="text" placeholder="EMP_ID" value={username} onChange={(e) => setUsername(e.target.value)} />
                  </div>
                  <div className="input-field">
                    <label>Password</label>
                    <input type="password" placeholder="••••••••" value={password} onChange={(e) => setPassword(e.target.value)} />
                  </div>
                  <button type="submit" className="login-btn-active">Authorize Login</button>
                  <div className="footer-links">
                    <button type="button" onClick={accessMemo} className="link-btn">Staff Memo (Internal Only)</button>
                    <span>|</span>
                    <button type="button" className="link-btn disabled">Forgot Password</button>
                  </div>
                </form>
              </div>
            )}

            {page === 'memo' && (
              <div className="memo-container">
                <div className="memo-header">
                  <Shield size={20} />
                  <span>INTERNAL USE ONLY</span>
                </div>
                <h2>Subject: Security Migration & Temp Password</h2>
                <p>To all staff,</p>
                <p>We are migrating the employee portal. During this transition, we are using a shared temporary administrator account for all department heads.</p>
                <div className="credential-box">
                  <strong>Temporary Admin Credentials:</strong>
                  <p>User: <code>admin</code></p>
                  <p>Pass: <code>Admin2026!</code></p>
                </div>
                <p>Please delete this memo once you have successfully logged in.</p>
                <button onClick={() => setPage('login')} className="back-btn">Return to Login</button>
              </div>
            )}

            {page === 'dashboard' && (
              <div className="dashboard-container">
                <div className="dash-header">
                  <h3>Admin Central</h3>
                  <div className="user-badge">Role: Chief Administrator</div>
                </div>
                <div className="dash-grid">
                  <div className="dash-card">
                    <Lock size={24} />
                    <h4>Vault Access</h4>
                    <p>Current Status: Secured</p>
                  </div>
                  <div className="dash-card highlight">
                    <Download size={24} />
                    <h4>Database Backups</h4>
                    <p>File: vault_backup_2026.sql</p>
                    <button className="download-btn" onClick={() => alert('Flag: SHADOW_FLAG{B4NK_V4ULT_BR34CHED}')}>
                      Download Secret Key
                    </button>
                  </div>
                </div>
              </div>
            )}
          </div>
        )}

        {view === 'headers' && (
          <div className="headers-view">
            <div className="header-list">
              <div className="header-item"><span>HTTP/1.1</span> 200 OK</div>
              <div className="header-item"><span>Server:</span> BankSecure-V5</div>
              {isUnlocked ? (
                <>
                  <div className="header-item highlighted"><span>X-Dev-Mode:</span> Enabled</div>
                  <div className="header-item highlighted"><span>X-Internal-Memo:</span> /internal/memo-042.html</div>
                </>
              ) : (
                <div className="header-item blurred"><span>X-REDACTED:</span> investigating...</div>
              )}
              <div className="header-item"><span>X-Content-Type-Options:</span> nosniff</div>
            </div>
            {!isUnlocked && <p className="hint-text">Use 'curl -I bank-portal.local' in Terminal to see hidden headers.</p>}
          </div>
        )}

        {view === 'storage' && (
          <div className="storage-view">
            <h4>Application State</h4>
            <table className="storage-table">
              <tbody>
                <tr>
                  <td>logged_in</td>
                  <td>{isLogged.toString()}</td>
                </tr>
                <tr>
                  <td>memo_viewed</td>
                  <td>{memoAccessed.toString()}</td>
                </tr>
              </tbody>
            </table>
          </div>
        )}
      </div>

      <style>{`
        .bank-login-container {
          width: 100%;
          padding: 40px;
          display: flex;
          flex-direction: column;
          align-items: center;
          background: #f8f9fa;
          min-height: 400px;
        }
        .bank-login-box {
          width: 100%;
          max-width: 320px;
          background: white;
          padding: 24px;
          border-radius: 8px;
          box-shadow: 0 4px 12px rgba(0,0,0,0.1);
        }
        .input-field {
          margin-top: 15px;
        }
        .input-field label {
          display: block;
          font-size: 11px;
          font-weight: 700;
          margin-bottom: 5px;
          color: #666;
        }
        .input-field input {
          width: 100%;
          padding: 8px;
          border: 1px solid #ddd;
          border-radius: 4px;
        }
        .login-btn-active {
          width: 100%;
          margin-top: 20px;
          padding: 10px;
          background: #1a237e;
          color: white;
          border: none;
          border-radius: 4px;
          font-weight: 700;
          cursor: pointer;
        }
        .login-error-msg {
          background: #ffebee;
          color: #c62828;
          padding: 8px;
          border-radius: 4px;
          font-size: 11px;
          margin-bottom: 10px;
        }
        .footer-links {
          margin-top: 15px;
          display: flex;
          justify-content: center;
          gap: 10px;
          font-size: 10px;
        }
        .link-btn {
          background: none;
          border: none;
          color: #1a237e;
          cursor: pointer;
          font-size: 10px;
          padding: 0;
        }
        .link-btn.disabled {
          color: #999;
          cursor: not-allowed;
        }
        .memo-container {
          padding: 30px;
          background: #fff;
          color: #333;
          max-width: 500px;
        }
        .memo-header {
          display: flex;
          align-items: center;
          gap: 10px;
          color: #d32f2f;
          font-weight: 900;
          font-size: 12px;
          border-bottom: 1px solid #eee;
          padding-bottom: 10px;
          margin-bottom: 20px;
        }
        .credential-box {
          background: #f1f1f1;
          padding: 15px;
          border-left: 4px solid #1a237e;
          margin: 20px 0;
        }
        .dashboard-container {
          width: 100%;
          padding: 20px;
          background: #eef2f7;
          min-height: 400px;
        }
        .dash-header {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 20px;
          border-bottom: 2px solid #1a237e;
          padding-bottom: 10px;
        }
        .user-badge {
          font-size: 10px;
          background: #1a237e;
          color: white;
          padding: 2px 10px;
          border-radius: 20px;
        }
        .dash-grid {
          display: gap;
          grid-template-columns: 1fr 1fr;
          gap: 15px;
          display: flex;
        }
        .dash-card {
          flex: 1;
          background: white;
          padding: 20px;
          border-radius: 8px;
          text-align: center;
        }
        .dash-card.highlight {
          border: 2px dashed #1a237e;
        }
        .download-btn {
          margin-top: 10px;
          background: #27c93f;
          color: white;
          border: none;
          padding: 8px 15px;
          border-radius: 4px;
          cursor: pointer;
          font-weight: 700;
        }
        .headers-view, .storage-view {
          width: 100%;
          padding: 20px;
          font-family: monospace;
          color: #333;
        }
        .header-item { margin-bottom: 8px; }
        .header-item span { font-weight: bold; color: #000; margin-right: 5px; }
        .highlighted { background: #eaffee; color: #007a1a; padding: 2px 5px; border-radius: 3px; }
        .blurred { filter: blur(4px); opacity: 0.5; user-select: none; }
        .hint-text { margin-top: 20px; color: #666; font-style: italic; font-size: 11px; }
      `}</style>
    </div>
  );
};

export default BankSimulation;
