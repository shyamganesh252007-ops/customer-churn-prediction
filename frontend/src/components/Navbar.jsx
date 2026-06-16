import React from 'react';
import { motion } from 'framer-motion';
import { Link, useLocation } from 'react-router-dom';
import { BrainCircuit, Activity, BarChart2, Cpu, Settings } from 'lucide-react';
import './Navbar.css';

const Navbar = () => {
  const location = useLocation();

  const navLinks = [
    { name: 'Home', path: '/', icon: BrainCircuit },
    { name: 'Dashboard', path: '/dashboard', icon: Activity },
    { name: 'Predict', path: '/predict', icon: Cpu },
    { name: 'Data Science Lab', path: '/analytics', icon: BarChart2 },
    { name: 'ML Training', path: '/training', icon: Settings }
  ];

  return (
    <motion.nav 
      className="navbar"
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.5 }}
    >
      <div className="nav-brand">
        <BrainCircuit className="brand-icon pulse-glow" />
        <span className="brand-text text-gradient">ChurnSense AI</span>
      </div>
      
      <div className="nav-links">
        {navLinks.map((link) => {
          const isActive = location.pathname === link.path;
          const Icon = link.icon;
          return (
            <Link 
              key={link.name} 
              to={link.path}
              className={`nav-link ${isActive ? 'active' : ''}`}
            >
              <Icon size={18} />
              {link.name}
              {isActive && (
                <motion.div 
                  className="active-indicator"
                  layoutId="activeNav"
                />
              )}
            </Link>
          );
        })}
      </div>
      
      <div className="nav-actions">
        <button className="btn-primary">Enterprise Login</button>
      </div>
    </motion.nav>
  );
};

export default Navbar;
