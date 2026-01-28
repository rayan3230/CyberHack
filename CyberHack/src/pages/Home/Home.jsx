import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Play, Search, ShieldCheck } from 'lucide-react';
import Terminal from '../../components/Terminal/Terminal';
import './Home.css';

const Home = () => {
  const terminalCommands = [
    { input: 'whoami', output: 'guest_user' },
    { input: 'nmap -sV shadowlabs.io', output: 'PORT   STATE SERVICE\n80/tcp open  http\n443/tcp open https' },
    { input: 'ls -la /labs', output: 'drwxr-xr-x  room-01-linux\ndrwxr-xr-x  room-02-osint\n-rw-r--r--  flag.txt' },
    { input: 'cat flag.txt', output: 'SHADOW{SYST3M_1N1T1AL1Z3D}' }
  ];

  return (
    <div className="home-container">
      <section className="hero">
        <div className="hero-content">
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="hero-title"
          >
            Master the <span className="accent">Cyber</span> Domain
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="hero-subtitle"
          >
            Welcome to ShadowLabs. A frontend-first cybersecurity training platform. 
            Learn Linux, OSINT, SQL Injection, and more in an interactive sandbox.
          </motion.p>
          
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="hero-buttons"
          >
            <Link to="/learn" className="btn btn-primary">
              <Play size={18} />
              <span>Start Learning</span>
            </Link>
            <Link to="/rooms" className="btn btn-secondary">
              <Search size={18} />
              <span>Explore Rooms</span>
            </Link>
          </motion.div>
        </div>

        <motion.div 
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1 }}
          className="hero-terminal"
        >
          <Terminal commands={terminalCommands} />
        </motion.div>
      </section>

      <section className="features">
        <div className="feature-card">
          <ShieldCheck className="feature-icon" size={32} />
          <h3>Interactive Labs</h3>
          <p>Real-world scenarios simulated entirely in your browser.</p>
        </div>
        <div className="feature-card">
          <Terminal className="feature-icon" size={32} />
          <h3>Command Line Mastery</h3>
          <p>Get comfortable with the Linux terminal through hands-on practice.</p>
        </div>
        <div className="feature-card">
          <Search className="feature-icon" size={32} />
          <h3>OSINT Challenges</h3>
          <p>Learn how to track footprints and gather intelligence safely.</p>
        </div>
      </section>
    </div>
  );
};

export default Home;
