import React, { useState } from 'react';
import { Search, FileCode, Binary, Hash, Download, Eye, AlertTriangle, FileText, ChevronRight, HardDrive } from 'lucide-react';

const ForensicsSimulation = () => {
  const [activeTool, setActiveTool] = useState('browser');
  const [inputText, setInputText] = useState('');
  const [decodedText, setDecodedText] = useState('');
  const [selectedFile, setSelectedFile] = useState(null);

  const files = [
    { name: 'evidence.raw', size: '2.4 MB', type: 'Disk Image', content: 'HEX_START_7f454c46020101000000000000000000... (Binary Data) ... U0hBRE9XX0ZMQUd7U1RFR09fSDBYRU5fREFOR0VSfQ==' },
    { name: 'chat_log.txt', size: '12 KB', type: 'Text File', content: 'Agent: We need to hide the flag.\nSupervisor: Put it in the raw disk image as a base64 string at the end of sectoral data.' },
    { name: 'config.sys', size: '1 KB', type: 'System File', content: 'BOOT_LOADER=TRUE\nSECURE=FALSE' }
  ];

  const FLAG = "SHADOW_FLAG{STEGO_H0XEN_DANGER}";

  const handleDecode = () => {
    try {
      const decoded = atob(inputText.trim());
      setDecodedText(decoded);
      if (decoded === FLAG) {
        localStorage.setItem('room_06_step_decode', 'completed');
      }
    } catch (e) {
      setDecodedText('Error: Invalid Base64 format');
    }
  };

  const copyToDecoder = (text) => {
    // Extract base64 part - simple regex for demo
    const match = text.match(/[A-Za-z0-9+/]{20,}={0,2}/);
    if (match) {
        setInputText(match[0]);
        setActiveTool('decoder');
    }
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
          onClick={() => setActiveTool('browser')}
          style={{
            background: activeTool === 'browser' ? '#1f6feb' : 'transparent',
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
          <HardDrive size={16} /> File Explorer
        </button>
        <button 
          onClick={() => setActiveTool('hex')}
          style={{
            background: activeTool === 'hex' ? '#1f6feb' : 'transparent',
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
          <Binary size={16} /> Hex Viewer
        </button>
        <button 
          onClick={() => setActiveTool('decoder')}
          style={{
            background: activeTool === 'decoder' ? '#1f6feb' : 'transparent',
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
          <Hash size={16} /> Base64 Tool
        </button>
      </div>

      <div style={{ flex: 1, padding: '20px', overflowY: 'auto', display: 'flex', gap: '20px' }}>
        {activeTool === 'browser' && (
          <div style={{ width: '100%' }}>
            <h3 style={{ marginBottom: '15px' }}>Recovered Media</h3>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(200px, 1fr))', gap: '15px' }}>
              {files.map(file => (
                <div 
                  key={file.name}
                  onClick={() => setSelectedFile(file)}
                  style={{
                    padding: '20px',
                    background: selectedFile?.name === file.name ? '#1f2937' : '#161b22',
                    border: '1px solid #30363d',
                    borderRadius: '8px',
                    textAlign: 'center',
                    cursor: 'pointer',
                    transition: 'all 0.2s'
                  }}
                >
                  {file.type === 'Disk Image' ? <HardDrive size={32} color="#f2cc60" /> : <FileText size={32} color="#58a6ff" />}
                  <div style={{ marginTop: '10px', fontSize: '14px', fontWeight: 'bold' }}>{file.name}</div>
                  <div style={{ fontSize: '11px', color: '#8b949e', marginTop: '5px' }}>{file.size}</div>
                </div>
              ))}
            </div>

            {selectedFile && (
              <div style={{ marginTop: '30px', padding: '20px', background: '#0d1117', border: '1px solid #30363d', borderRadius: '8px' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '15px' }}>
                    <h4 style={{ margin: 0 }}>Metadata: {selectedFile.name}</h4>
                    <button 
                         onClick={() => setActiveTool('hex')}
                         style={{ background: '#21262d', border: '1px solid #30363d', color: '#e6edf3', padding: '4px 10px', borderRadius: '4px', fontSize: '11px', cursor: 'pointer' }}>
                        Open in Hex Viewer
                    </button>
                </div>
                <pre style={{ fontSize: '12px', color: '#8b949e', whiteSpace: 'pre-wrap', maxHeight: '200px', overflowY: 'auto' }}>
                  {selectedFile.content}
                </pre>
                {selectedFile.name === 'evidence.raw' && (
                    <button 
                        onClick={() => copyToDecoder(selectedFile.content)}
                        style={{ marginTop: '15px', background: '#238636', border: 'none', color: 'white', padding: '8px 15px', borderRadius: '4px', cursor: 'pointer', fontSize: '12px' }}>
                        Send extracted Base64 to Decoder
                    </button>
                )}
              </div>
            )}
          </div>
        )}

        {activeTool === 'hex' && (
          <div style={{ width: '100%' }}>
            <div style={{ display: 'flex', gap: '20px' }}>
                <div style={{ flex: 1, background: '#161b22', padding: '15px', borderRadius: '8px', border: '1px solid #30363d' }}>
                    <h4 style={{ marginTop: 0, color: '#f2cc60' }}>Raw Sector Data</h4>
                    <div style={{ columns: '2', fontSize: '12px', color: '#8b949e' }}>
                        <div>00000000: 7f 45 4c 46 02 01 01 00</div>
                        <div>00000008: 00 00 00 00 00 00 00 00</div>
                        <div>00000010: 03 00 3e 00 01 00 00 00</div>
                        <div>00000018: 90 28 01 00 00 00 00 00</div>
                        <div>... (truncated bytes) ...</div>
                        <div>00002A30: 55 30 68 42 52 45 39 58</div>
                        <div>00002A38: 56 46 4d 41 51 37 52 46</div>
                        <div>00002A40: 4f 52 33 4e 53 31 43 54</div>
                        <div>00002A48: 58 5f 51 33 43 4f 44 4d</div>
                        <div>00002A50: 33 52 46 51 3d 3d 00 00</div>
                    </div>
                </div>
                <div style={{ width: '300px', background: '#161b22', padding: '15px', borderRadius: '8px', border: '1px solid #30363d' }}>
                    <h4 style={{ marginTop: 0 }}>Findings</h4>
                    <p style={{ fontSize: '11px', color: '#8b949e' }}>
                        Suspected payload discovered at offset <code>0x00002A30</code>.
                    </p>
                    <div style={{ background: '#0d1117', padding: '10px', borderRadius: '4px', fontSize: '11px', wordBreak: 'break-all', color: '#f2cc60' }}>
                        U0hBRE9XX0ZMQUd7U1RFR09fSDBYRU5fREFOR0VSfQ==
                    </div>
                    <button 
                        onClick={() => copyToDecoder('U0hBRE9XX0ZMQUd7U1RFR09fSDBYRU5fREFOR0VSfQ==')}
                        style={{ marginTop: '10px', width: '100%', background: '#1f6feb', border: 'none', color: 'white', padding: '5px', borderRadius: '4px', cursor: 'pointer' }}>
                        Send to Decoder
                    </button>
                </div>
            </div>
          </div>
        )}

        {activeTool === 'decoder' && (
          <div style={{ width: '100%', maxWidth: '600px', margin: '0 auto' }}>
            <h3 style={{ marginBottom: '20px' }}>CyberChef-Lite: Base64 Decoder</h3>
            <div style={{ marginBottom: '20px' }}>
                <label style={{ display: 'block', fontSize: '13px', marginBottom: '8px' }}>Input (Base64)</label>
                <textarea 
                    value={inputText}
                    onChange={(e) => setInputText(e.target.value)}
                    placeholder="Paste Base64 string here..."
                    style={{
                        width: '100%',
                        height: '100px',
                        background: '#0d1117',
                        border: '1px solid #30363d',
                        borderRadius: '4px',
                        color: '#58a6ff',
                        padding: '10px',
                        resize: 'none'
                    }}
                />
            </div>
            <button 
                onClick={handleDecode}
                style={{
                    width: '100%',
                    padding: '12px',
                    background: '#238636',
                    border: 'none',
                    borderRadius: '4px',
                    color: 'white',
                    fontWeight: 'bold',
                    cursor: 'pointer'
                }}
            >
                Decode From Base64
            </button>

            {decodedText && (
                <div style={{ marginTop: '30px' }}>
                     <label style={{ display: 'block', fontSize: '13px', marginBottom: '8px' }}>Output (Raw Text)</label>
                     <div style={{
                         padding: '15px',
                         background: decodedText === FLAG ? 'rgba(56, 139, 253, 0.1)' : '#161b22',
                         border: decodedText === FLAG ? '1px solid #388bfd' : '1px solid #30363d',
                         borderRadius: '4px',
                         color: decodedText === FLAG ? '#58a6ff' : '#e6edf3',
                         fontSize: '14px',
                         minHeight: '40px'
                     }}>
                         {decodedText}
                     </div>
                </div>
            )}
          </div>
        )}
      </div>

      <div style={{
        padding: '10px 20px',
        background: '#010409',
        borderTop: '1px solid #30363d',
        display: 'flex',
        justifyContent: 'space-between',
        fontSize: '11px',
        color: '#8b949e'
      }}>
        <span>WORKSTATION: FORENSICS-STATION-01</span>
        <span>LOAD_SUCCESS: 100%</span>
      </div>
    </div>
  );
};

export default ForensicsSimulation;
