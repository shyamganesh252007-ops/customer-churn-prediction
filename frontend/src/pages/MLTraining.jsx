import React, { useState } from 'react';
import axios from 'axios';
import { motion, AnimatePresence } from 'framer-motion';
import { Database, GitBranch, Play, CheckCircle, BarChart2 } from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell } from 'recharts';

const MLTraining = () => {
  const [algo, setAlgo] = useState('Random Forest');
  const [loading, setLoading] = useState(false);
  const [progress, setProgress] = useState(0);
  const [result, setResult] = useState(null);

  const algorithms = [
    'Logistic Regression', 'Decision Tree', 'Random Forest', 
    'SVM', 'KNN', 'Gradient Boosting', 'XGBoost', 'AdaBoost'
  ];

  const handleTrain = async () => {
    setLoading(true);
    setProgress(0);
    setResult(null);

    // Simulate progress animation while waiting for API
    const progressInterval = setInterval(() => {
      setProgress(prev => {
        if (prev >= 90) return prev;
        return prev + Math.random() * 15;
      });
    }, 500);

    try {
      const res = await axios.post('http://localhost:8000/api/train', { algorithm: algo });
      clearInterval(progressInterval);
      setProgress(100);
      
      setTimeout(() => {
        setResult(res.data.data);
        setLoading(false);
      }, 500);
    } catch (err) {
      console.error(err);
      clearInterval(progressInterval);
      setLoading(false);
      alert("Error training model");
    }
  };

  const MetricCard = ({ title, value }) => (
    <div style={{ background: 'rgba(0,0,0,0.2)', padding: '1.5rem', borderRadius: '12px', border: '1px solid var(--border-glass)', textAlign: 'center' }}>
      <div style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', marginBottom: '0.5rem' }}>{title}</div>
      <div style={{ fontSize: '2rem', fontWeight: 700, color: 'var(--text-primary)' }}>{value}</div>
    </div>
  );

  return (
    <div style={{ padding: '2rem 4rem' }}>
      <div style={{ marginBottom: '2rem' }}>
        <h1 className="text-gradient" style={{ fontSize: '2.5rem', marginBottom: '0.5rem' }}>Machine Learning Studio</h1>
        <p style={{ color: 'var(--text-secondary)' }}>Train, evaluate, and deploy classification models on the customer dataset.</p>
      </div>
      
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 2fr', gap: '2rem' }}>
        
        {/* Left Column: Configuration & Dataset Stats */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
          <motion.div className="glass-panel" initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }}>
            <h3 style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '1.5rem' }}>
              <Database size={20} className="text-gradient" /> Dataset Overview
            </h3>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
              <MetricCard title="Total Samples" value="2,000" />
              <MetricCard title="Features" value="11" />
              <MetricCard title="Churn Rate" value="14.2%" />
              <MetricCard title="Missing Vals" value="0" />
            </div>
          </motion.div>

          <motion.div className="glass-panel" initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.1 }}>
            <h3 style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '1.5rem' }}>
              <GitBranch size={20} className="text-gradient" /> Training Configuration
            </h3>
            <div style={{ marginBottom: '1.5rem' }}>
              <label style={{ display: 'block', marginBottom: '0.5rem', color: 'var(--text-secondary)' }}>Algorithm</label>
              <select 
                value={algo} 
                onChange={e => setAlgo(e.target.value)}
                style={{ width: '100%', padding: '0.8rem', borderRadius: '8px', background: 'var(--bg-secondary)', color: 'white', border: '1px solid var(--border-glass)' }}
                disabled={loading}
              >
                {algorithms.map(a => <option key={a}>{a}</option>)}
              </select>
            </div>
            
            <div style={{ marginBottom: '2rem' }}>
              <label style={{ display: 'block', marginBottom: '0.5rem', color: 'var(--text-secondary)' }}>Train / Test Split</label>
              <div style={{ display: 'flex', height: '12px', borderRadius: '6px', overflow: 'hidden' }}>
                <div style={{ width: '80%', background: 'var(--accent-purple)' }} title="Train (80%)"></div>
                <div style={{ width: '20%', background: 'var(--accent-cyan)' }} title="Test (20%)"></div>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.8rem', color: 'var(--text-secondary)', marginTop: '0.5rem' }}>
                <span>Train: 80%</span>
                <span>Test: 20%</span>
              </div>
            </div>

            <button className="btn-primary" onClick={handleTrain} disabled={loading} style={{ width: '100%', padding: '1rem', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.5rem' }}>
              {loading ? 'Initializing Pipeline...' : <><Play size={18} /> Run Training Job</>}
            </button>

            <AnimatePresence>
              {loading && (
                <motion.div 
                  initial={{ opacity: 0, height: 0 }} 
                  animate={{ opacity: 1, height: 'auto' }} 
                  exit={{ opacity: 0, height: 0 }}
                  style={{ marginTop: '1.5rem' }}
                >
                  <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.85rem', color: 'var(--text-secondary)', marginBottom: '0.5rem' }}>
                    <span>Training {algo}...</span>
                    <span>{Math.round(progress)}%</span>
                  </div>
                  <div className="progress-bar-bg" style={{ marginTop: 0 }}>
                    <div className="progress-bar-fill" style={{ width: `${progress}%`, transition: 'width 0.2s' }}></div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
        </div>

        {/* Right Column: Results & Visualization */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
          <AnimatePresence mode="wait">
            {!result && !loading ? (
              <motion.div 
                key="empty"
                className="glass-panel" 
                initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
                style={{ height: '100%', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', color: 'var(--text-secondary)' }}
              >
                <BarChart2 size={64} style={{ opacity: 0.2, marginBottom: '1rem' }} />
                <h3>No Model Trained Yet</h3>
                <p>Configure parameters on the left and run a training job.</p>
              </motion.div>
            ) : result ? (
              <motion.div 
                key="results"
                className="glass-panel"
                initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }}
                style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', paddingBottom: '1.5rem', borderBottom: '1px solid var(--border-glass)' }}>
                  <CheckCircle size={32} color="var(--status-low)" />
                  <div>
                    <h2 style={{ margin: 0 }}>{algo} Trained Successfully</h2>
                    <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', margin: 0 }}>Model saved as {result.model_filename}</p>
                  </div>
                </div>

                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '1rem' }}>
                  <MetricCard title="Accuracy" value={`${(result.metrics.accuracy * 100).toFixed(1)}%`} />
                  <MetricCard title="F1 Score" value={`${(result.metrics.f1 * 100).toFixed(1)}%`} />
                  <MetricCard title="Precision" value={`${(result.metrics.precision * 100).toFixed(1)}%`} />
                  <MetricCard title="ROC-AUC" value={`${(result.metrics.roc_auc * 100).toFixed(1)}%`} />
                </div>

                <div style={{ height: '300px', marginTop: '1rem' }}>
                  <h3 style={{ color: 'var(--text-secondary)', marginBottom: '1rem' }}>Performance Comparison</h3>
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={[
                      { metric: 'Accuracy', value: result.metrics.accuracy * 100, color: 'var(--accent-blue)' },
                      { metric: 'Precision', value: result.metrics.precision * 100, color: 'var(--accent-cyan)' },
                      { metric: 'Recall', value: result.metrics.recall * 100, color: 'var(--accent-purple)' },
                      { metric: 'F1 Score', value: result.metrics.f1 * 100, color: 'var(--status-low)' },
                    ]}>
                      <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" vertical={false} />
                      <XAxis dataKey="metric" stroke="var(--text-secondary)" />
                      <YAxis stroke="var(--text-secondary)" domain={[0, 100]} />
                      <Tooltip contentStyle={{ background: 'var(--bg-secondary)', border: '1px solid var(--border-glass)' }} cursor={{fill: 'rgba(255,255,255,0.05)'}} />
                      <Bar dataKey="value" radius={[4, 4, 0, 0]}>
                        {
                          [0,1,2,3].map((entry, index) => (
                            <Cell key={`cell-${index}`} fill={['var(--accent-blue)', 'var(--accent-cyan)', 'var(--accent-purple)', 'var(--status-low)'][index]} />
                          ))
                        }
                      </Bar>
                    </BarChart>
                  </ResponsiveContainer>
                </div>
              </motion.div>
            ) : (
              <motion.div 
                key="loading"
                className="glass-panel" 
                initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
                style={{ height: '100%', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center' }}
              >
                <div className="typing-indicator" style={{ transform: 'scale(2)' }}>
                  <span></span><span></span><span></span>
                </div>
                <h3 style={{ marginTop: '2rem', color: 'var(--text-secondary)' }}>Processing {algo}...</h3>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

      </div>
    </div>
  );
};

export default MLTraining;
