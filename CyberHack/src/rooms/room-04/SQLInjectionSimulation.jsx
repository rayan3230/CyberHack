import React, { useState } from 'react';
import { Database, Search, Shield, AlertTriangle, CheckCircle, Terminal } from 'lucide-react';

const SQLInjectionSimulation = () => {
  const [queryId, setQueryId] = useState('');
  const [results, setResults] = useState(null);
  const [error, setError] = useState(null);
  const [debugMode, setDebugMode] = useState(false);

  const mockDb = [
    { id: '1', name: 'John Admin', balance: '$2,500,000', note: 'Master Vault Key: KEY_SQL_7712' },
    { id: '2', name: 'Jane Staff', balance: '$45,000', note: 'Standard Employee' },
    { id: '3', name: 'Bob Security', balance: '$62,000', note: 'Logs are stored in /var/db/logs' }
  ];

  const handleQuery = (e) => {
    e.preventDefault();
    setResults(null);
    setError(null);

    // Simulation of a vulnerable query: "SELECT * FROM users WHERE id = '" + queryId + "'"
    const input = queryId.toLowerCase();

    if (input.includes("' or '1'='1") || input.includes("' or 1=1")) {
      setResults(mockDb);
    } else if (input.includes("' union select") || input.includes("' union all select")) {
      // Simulate UNION injection error/result
      setResults([
        ...mockDb,
        { id: '?', name: 'DB_VERSION', balance: 'MariaDB 10.5.9', note: 'FLAG: SHADOW_FLAG{SQL1_M4ST3R_V4ULT}' }
      ]);
    } else {
      const found = mockDb.find(u => u.id === input);
      if (found) {
        setResults([found]);
      } else {
        setError(`SQL Error: No user found with ID '${queryId}'`);
      }
    }
  };

  return (
    <div className="sqli-container">
      <div className="sqli-header">
        <Database size={18} />
        <span>Bank Database Query Tool v0.1 (Beta)</span>
      </div>

      <div className="sqli-main">
        <div className="alert-banner">
          <AlertTriangle size={14} />
          <span>Internal Developer Tool - DO NOT EXPOSE TO WEB</span>
        </div>

        <div className="query-box">
          <form onSubmit={handleQuery}>
            <div className="input-row">
              <label>Lookup User ID:</label>
              <input 
                type="text" 
                value={queryId} 
                onChange={(e) => setQueryId(e.target.value)}
                placeholder="Ex: 1, 2, 3"
              />
              <button type="submit">Run Query</button>
            </div>
            <div className="debug-toggle">
              <input type="checkbox" checked={debugMode} onChange={() => setDebugMode(!debugMode)} />
              <span>Show SQL Debug View</span>
            </div>
          </form>
        </div>

        {debugMode && (
          <div className="sql-debug">
            <code>SELECT * FROM users WHERE id = '<span className="injection-point">{queryId || ""}</span>';</code>
          </div>
        )}

        <div className="results-area">
          {error && <div className="sql-error-msg">{error}</div>}
          
          {results && (
            <div className="db-table-wrapper">
              <table className="db-table">
                <thead>
                  <tr>
                    <th>ID</th>
                    <th>Name</th>
                    <th>Balance</th>
                    <th>Notes</th>
                  </tr>
                </thead>
                <tbody>
                  {results.map((row, idx) => (
                    <tr key={idx}>
                      <td>{row.id}</td>
                      <td>{row.name}</td>
                      <td>{row.balance}</td>
                      <td className="note-cell">{row.note}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
          
          {!results && !error && (
            <div className="placeholder-text">Enter a user ID to retrieve account balance.</div>
          )}
        </div>
      </div>

      <style>{`
        .sqli-container {
          background: #f4f4f4;
          color: #333;
          border-radius: 8px;
          overflow: hidden;
          height: 550px;
          display: flex;
          flex-direction: column;
          font-family: 'Segoe UI', sans-serif;
        }
        .sqli-header {
          background: #2c3e50;
          color: white;
          padding: 10px 15px;
          display: flex;
          align-items: center;
          gap: 10px;
          font-weight: bold;
        }
        .sqli-main { padding: 20px; flex: 1; overflow-y: auto; }
        
        .alert-banner {
          background: #fff3cd;
          color: #856404;
          padding: 10px;
          border-radius: 4px;
          border: 1px solid #ffeeba;
          display: flex;
          align-items: center;
          gap: 10px;
          font-size: 12px;
          margin-bottom: 20px;
        }
        
        .query-box {
          background: white;
          padding: 20px;
          border-radius: 8px;
          box-shadow: 0 2px 8px rgba(0,0,0,0.05);
          margin-bottom: 20px;
        }
        .input-row { display: flex; align-items: center; gap: 15px; }
        .input-row label { font-size: 14px; font-weight: 600; }
        .input-row input { 
          flex: 1; 
          padding: 8px; 
          border: 1px solid #ddd; 
          border-radius: 4px; 
          font-family: monospace;
        }
        .input-row button {
          background: #3498db;
          color: white;
          border: none;
          padding: 8px 15px;
          border-radius: 4px;
          cursor: pointer;
          font-weight: bold;
        }
        .debug-toggle { margin-top: 10px; display: flex; align-items: center; gap: 8px; font-size: 11px; color: #666; }
        
        .sql-debug {
          background: #222;
          color: #eee;
          padding: 10px;
          border-radius: 4px;
          margin-bottom: 20px;
          font-size: 13px;
        }
        .injection-point { color: #f1c40f; font-weight: bold; }
        
        .sql-error-msg {
          background: #f8d7da;
          color: #721c24;
          padding: 12px;
          border-radius: 4px;
          border: 1px solid #f5c6cb;
          margin-bottom: 20px;
          font-family: monospace;
          font-size: 12px;
        }
        
        .db-table-wrapper { border: 1px solid #ddd; border-radius: 4px; overflow: hidden; background: white; }
        .db-table { width: 100%; border-collapse: collapse; font-size: 13px; }
        .db-table th { background: #f8f9fa; border-bottom: 1px solid #ddd; padding: 10px; text-align: left; }
        .db-table td { padding: 10px; border-bottom: 1px solid #eee; }
        .note-cell { color: #27ae60; font-weight: 500; }
        
        .placeholder-text { text-align: center; color: #999; margin-top: 50px; }
      `}</style>
    </div>
  );
};

export default SQLInjectionSimulation;
