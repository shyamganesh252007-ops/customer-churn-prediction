import React from 'react';
import './Footer.css';

const Footer = () => {
  return (
    <footer className="footer glass-panel">
      <div className="footer-content">
        <div className="footer-brand">
          <h2 className="text-gradient">ChurnSense AI</h2>
          <p>Enterprise-grade predictive analytics powered by advanced machine learning models.</p>
        </div>
        <div className="footer-links">
          <div>
            <h3>Product</h3>
            <ul>
              <li>Features</li>
              <li>Integrations</li>
              <li>Pricing</li>
            </ul>
          </div>
          <div>
            <h3>Resources</h3>
            <ul>
              <li>Documentation</li>
              <li>API Reference</li>
              <li>Case Studies</li>
            </ul>
          </div>
          <div>
            <h3>Company</h3>
            <ul>
              <li>About Us</li>
              <li>Careers</li>
              <li>Contact</li>
            </ul>
          </div>
        </div>
      </div>
      <div className="footer-bottom">
        <p>&copy; 2026 ChurnSense AI. All rights reserved.</p>
      </div>
    </footer>
  );
};

export default Footer;
