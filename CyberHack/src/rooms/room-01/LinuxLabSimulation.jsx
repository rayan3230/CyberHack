import React, { useState, useEffect } from 'react';
import { Terminal as TerminalIcon, Folder, File, ChevronRight, CheckCircle2, Info, Monitor, BookOpen, HardDrive } from 'lucide-react';

const LinuxLabSimulation = () => {
  const [activeTab, setActiveTab] = useState('lab');
  const [commandsRun, setCommandsRun] = useState([]);
  const [currentStep, setCurrentStep] = useState(0);

  const steps = [
    { id: 1, cmd: 'ls', title: 'List Files', desc: 'Type "ls" to see the contents of your current directory.' },
    { id: 2, cmd: 'ls -la', title: 'Hidden Files', desc: 'Use "ls -la" to reveal hidden files started with a dot (.).' },
    { id: 3, cmd: 'cd documents', title: 'Navigation', desc: 'Use "cd documents" to enter the documents folder.' },
    { id: 4, cmd: 'cat flag.txt', title: 'Reading Data', desc: 'Type "cat flag.txt" (or find it in the secret folder) to see its content.' }
  ];

  // We listen to the shared shell state if possible, or just simulate here.
  // For simplicity and "Pro" feel, we'll track the commands run in the main terminal
  // by listening to the terminal output or just providing an internal mini-terminal.
  
  // Actually, since the Terminal is a global component, it's better to make
  // this simulation a "Dashboard" that complements the terminal.
  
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
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: '#58a6ff', fontWeight: 'bold' }}>
          <Monitor size={18} /> Linux Training Module
        </div>
      </div>

      <div style={{ flex: 1, padding: '20px', display: 'flex', gap: '20px', overflow: 'hidden' }}>
        {/* Progress Sidebar */}
        <div style={{ width: '300px', background: '#161b22', borderRadius: '8px', border: '1px solid #30363d', padding: '15px', display: 'flex', flexDirection: 'column' }}>
          <h4 style={{ margin: '0 0 15px 0', borderBottom: '1px solid #30363d', paddingBottom: '10px' }}>Current Objectives</h4>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
            {steps.map((step, idx) => (
              <div key={step.id} style={{
                opacity: idx <= currentStep ? 1 : 0.4,
                display: 'flex',
                gap: '12px'
              }}>
                <div style={{ marginTop: '2px' }}>
                  {idx < currentStep ? (
                    <CheckCircle2 size={18} color="#3fb950" />
                  ) : idx === currentStep ? (
                    <div style={{ width: '18px', height: '18px', borderRadius: '50%', border: '2px solid #1f6feb' }} />
                  ) : (
                    <div style={{ width: '18px', height: '18px', borderRadius: '50%', border: '2px solid #30363d' }} />
                  )}
                </div>
                <div>
                  <div style={{ fontSize: '13px', fontWeight: 'bold' }}>{step.title}</div>
                  <div style={{ fontSize: '11px', color: '#8b949e', marginTop: '4px' }}>{step.desc}</div>
                </div>
              </div>
            ))}
          </div>
          
          <div style={{ marginTop: 'auto', padding: '15px', background: '#21262d', borderRadius: '6px' }}>
             <h5 style={{ margin: '0 0 8px 0', display: 'flex', alignItems: 'center', gap: '5px' }}>
               <Info size={14} color="#f2cc60" /> Tips
             </h5>
             <p style={{ margin: 0, fontSize: '11px', color: '#8b949e' }}>
               The terminal below uses a real (simulated) file system. Changes you make with <code>mkdir</code> or <code>echo</code> are persistent!
             </p>
          </div>
        </div>

        {/* File System Visualizer */}
        <div style={{ flex: 1, background: '#161b22', borderRadius: '8px', border: '1px solid #30363d', padding: '20px', overflowY: 'auto' }}>
           <h4 style={{ margin: '0 0 20px 0', display: 'flex', alignItems: 'center', gap: '8px' }}>
             <HardDrive size={18} color="#58a6ff" /> File System Visualization (/home/guest)
           </h4>

           <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px', color: '#8b949e' }}>
                 <Folder size={16} color="#f2cc60" /> <span>.</span>
              </div>
              <div style={{ marginLeft: '25px', display: 'flex', flexDirection: 'column', gap: '8px' }}>
                 <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                    <File size={16} color="#8b949e" /> <span>notes.txt</span>
                 </div>
                 <div style={{ display: 'flex', alignItems: 'center', gap: '10px', color: '#e6edf3' }}>
                    <Folder size={16} color="#f2cc60" /> <span>documents/</span>
                 </div>
                 <div style={{ marginLeft: '25px', display: 'flex', alignItems: 'center', gap: '10px' }}>
                    <File size={16} color="#8b949e" /> <span>readme.md</span>
                 </div>
                 <div style={{ display: 'flex', alignItems: 'center', gap: '10px', color: '#8b949e', opacity: 0.6 }}>
                    <Folder size={16} color="#f2cc60" /> <span>.secret/</span> <span style={{ fontSize: '10px', fontStyle: 'italic' }}>(Hidden)</span>
                 </div>
                 <div style={{ marginLeft: '25px', display: 'flex', alignItems: 'center', gap: '10px', opacity: 0.6 }}>
                    <File size={16} color="#8b949e" /> <span>flag.txt</span>
                 </div>
              </div>
           </div>

           <div style={{ marginTop: '40px', padding: '20px', background: '#0d1117', border: '1px solid #30363d', borderRadius: '8px' }}>
              <div style={{ fontSize: '14px', marginBottom: '15px', color: '#58a6ff', fontWeight: 'bold' }}>Linux Command Reference</div>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '15px' }}>
                 <div style={{ fontSize: '12px' }}>
                    <code style={{ color: '#f2cc60' }}>ls</code> - List directory contents
                 </div>
                 <div style={{ fontSize: '12px' }}>
                    <code style={{ color: '#f2cc60' }}>cd</code> - Change directory
                 </div>
                 <div style={{ fontSize: '12px' }}>
                    <code style={{ color: '#f2cc60' }}>cat</code> - Display file content
                 </div>
                 <div style={{ fontSize: '12px' }}>
                    <code style={{ color: '#f2cc60' }}>pwd</code> - Print working directory
                 </div>
              </div>
           </div>
        </div>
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
        <span>TERMINAL: CONNECTED</span>
        <span>OS: SHADOW_OS V2.4</span>
      </div>
    </div>
  );
};

export default LinuxLabSimulation;
