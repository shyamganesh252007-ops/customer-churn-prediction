import React from 'react';
import { motion } from 'framer-motion';
import { ShieldAlert, TrendingUp, Users, Activity } from 'lucide-react';
import './Home.css';

const Home = () => {
  return (
    <div className="home-container">
      {/* Animated Particles Background Simulation */}
      <div className="particles-overlay"></div>

      <motion.section 
        className="hero-section"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1 }}
      >
        <div className="hero-content">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <div className="badge">Enterprise Grade Analytics</div>
            <h1 className="hero-title">
              Predict Customer Churn <br />
              <span className="text-gradient">Before It Happens</span>
            </h1>
            <p className="hero-subtitle">
              Reduce customer loss using AI. Empower your enterprise with state-of-the-art machine learning algorithms. 
              Identify at-risk customers, optimize retention strategies, and secure your revenue instantly.
            </p>
            <div className="hero-actions">
              <button className="btn-primary" style={{ padding: '1rem 2rem', fontSize: '1.1rem' }}>Deploy Models</button>
              <button className="btn-secondary" style={{ padding: '1rem 2rem', fontSize: '1.1rem' }}>View Live Demo</button>
            </div>
          </motion.div>
        </div>

        <div className="hero-visuals">
          <motion.div 
            className="floating-card glass-card card-1"
            animate={{ y: [0, -15, 0] }}
            transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
          >
            <div className="card-header">
              <ShieldAlert className="card-icon" style={{ color: 'var(--status-high)' }} />
              <span>Revenue at Risk</span>
            </div>
            <h2>₹20 Crore</h2>
            <div className="card-trend positive"><TrendingUp size={14}/> +12% vs last month</div>
          </motion.div>

          <motion.div 
            className="floating-card glass-card card-2"
            animate={{ y: [0, -20, 0] }}
            transition={{ duration: 6, repeat: Infinity, ease: "easeInOut", delay: 1 }}
          >
            <div className="card-header">
              <Users className="card-icon" style={{ color: 'var(--accent-cyan)' }} />
              <span>Predicted Churn Rate</span>
            </div>
            <h2>14.2%</h2>
            <div className="card-trend negative">-2.4% improved</div>
          </motion.div>

          <motion.div 
            className="floating-card glass-card card-3"
            animate={{ y: [0, -10, 0] }}
            transition={{ duration: 4, repeat: Infinity, ease: "easeInOut", delay: 2 }}
          >
            <div className="card-header">
              <Activity className="card-icon" style={{ color: 'var(--accent-purple)' }} />
              <span>Model Confidence</span>
            </div>
            <h2>94.8%</h2>
            <div className="progress-bar-bg">
              <div className="progress-bar-fill" style={{ width: '94.8%' }}></div>
            </div>
          </motion.div>
        </div>
      </motion.section>
      
      <section className="features-section">
        <h2 className="section-title text-gradient">AI-Powered Retention Ecosystem</h2>
        <div className="features-grid">
          {[
            { title: "Predictive Analytics", desc: "Identify flight-risk customers 90 days before they cancel.", icon: "🔮" },
            { title: "Revenue Protection", desc: "Calculate exact MRR at risk and prioritize high-value saves.", icon: "💰" },
            { title: "Smart Segmentation", desc: "Automatically cluster users based on behavioral churn signals.", icon: "📊" },
            { title: "Prescriptive Actions", desc: "Generate targeted retention offers utilizing generative AI.", icon: "🤖" }
          ].map((feat, i) => (
            <motion.div 
              key={i}
              className="feature-card glass-panel"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              whileHover={{ scale: 1.05 }}
            >
              <div className="feature-icon">{feat.icon}</div>
              <h3>{feat.title}</h3>
              <p>{feat.desc}</p>
            </motion.div>
          ))}
        </div>
      </section>
    </div>
  );
};

export default Home;
