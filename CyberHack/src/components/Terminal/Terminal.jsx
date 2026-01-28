import React, { useState, useEffect, useRef } from 'react';
import { Terminal as TerminalIcon, X, Minus, Square } from 'lucide-react';
import Shell from '../../utils/shell';
import './Terminal.css';

const Terminal = ({ 
  initialCommands = [], 
  title = "shadow-labs --terminal",
  interactive = false,
  shell: providedShell
}) => {
  // Use provided shell or create a local one if none provided
  const [shellInstance] = useState(() => providedShell || new Shell());
  const [lines, setLines] = useState([]);
  const [input, setInput] = useState('');
  const [currentCommandIndex, setCurrentCommandIndex] = useState(0);
  const [isTyping, setIsTyping] = useState(false);
  const [isFocused, setIsFocused] = useState(true);
  const bodyRef = useRef(null);
  const inputRef = useRef(null);

  // Auto-scroll to bottom
  useEffect(() => {
    if (bodyRef.current) {
      bodyRef.current.scrollTop = bodyRef.current.scrollHeight;
    }
  }, [lines, isTyping]);

  const handleContainerClick = () => {
    if (inputRef.current) {
      inputRef.current.focus();
    }
  };

  useEffect(() => {
    if (initialCommands.length === 0) return;

    const timer = setTimeout(() => {
      if (currentCommandIndex < initialCommands.length) {
        setIsTyping(true);
        const command = initialCommands[currentCommandIndex];
        
        setLines(prev => [...prev, { type: 'input', text: command.input, prompt: 'guest@shadowlabs:~$ ' }]);
        
        setTimeout(() => {
          if (command.output) {
            setLines(prev => [...prev, { type: 'output', text: command.output }]);
          }
          setCurrentCommandIndex(prev => prev + 1);
          setIsTyping(false);
        }, 800);
      }
    }, 1000);

    return () => clearTimeout(timer);
  }, [currentCommandIndex, initialCommands]);

  const handleCommand = (e) => {
    if (e.key === 'Enter') {
      const command = input.trim();
      setLines(prev => [...prev, { type: 'input', text: command, prompt: `guest@shadowlabs:${shellInstance.getPromptPath()}$ ` }]);
      
      const result = shellInstance.execute(command);
      
      if (result === 'CLEAR_TERMINAL') {
        setLines([]);
      } else if (result) {
        setLines(prev => [...prev, { type: 'output', text: result }]);
      }
      
      setInput('');
    }
  };

  return (
    <div className="terminal-container" onClick={handleContainerClick}>
      <div className="terminal-header">
        <div className="terminal-controls">
          <div className="control close"><X size={10} /></div>
          <div className="control minimize"><Minus size={10} /></div>
          <div className="control maximize"><Square size={10} /></div>
        </div>
        <div className="terminal-title">
          <TerminalIcon size={14} />
          <span>{title}</span>
        </div>
      </div>
      <div className="terminal-body" ref={bodyRef}>
        {lines.map((line, idx) => (
          <div key={idx} className={`terminal-line ${line.type}`}>
            {line.type === 'input' && <span className="prompt">{line.prompt}</span>}
            <span className="text">{line.text}</span>
          </div>
        ))}
        
        {isTyping && (
          <div className="terminal-line input">
            <span className="prompt">guest@shadowlabs:~$ </span>
            <span className="cursor"></span>
          </div>
        )}

        {interactive && !isTyping && (
          <div className="terminal-line input">
            <span className="prompt">guest@shadowlabs:{shellInstance.getPromptPath()}$ </span>
            <div className="terminal-input-wrapper">
              <input 
                ref={inputRef}
                type="text" 
                className="terminal-input"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={handleCommand}
                onFocus={() => setIsFocused(true)}
                onBlur={() => setIsFocused(false)}
                autoFocus
              />
              <span className="terminal-text-mirror">{input}</span>
              <span className={`cursor ${isFocused ? 'pulse' : ''}`}></span>
            </div>
          </div>
        )}

        {!interactive && !isTyping && currentCommandIndex >= initialCommands.length && (
          <div className="terminal-line input">
            <span className="prompt">guest@shadowlabs:~$ </span>
            <span className={`cursor ${isFocused ? 'pulse' : ''}`}></span>
          </div>
        )}
      </div>
    </div>
  );
};

export default Terminal;
