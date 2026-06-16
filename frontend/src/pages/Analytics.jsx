import React from 'react';
import { motion } from 'framer-motion';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar, ScatterChart, Scatter, ZAxis } from 'recharts';

const Analytics = () => {
  // Mock Data Science Visualizations Data
  const rocData = Array.from({length: 20}, (_, i) => {
    const fpr = i * 0.05;
    return { fpr: fpr.toFixed(2), tpr: Math.min(1, (fpr * 3) / (1 + fpr * 2)).toFixed(2) };
  });

  const featureImportance = [
    { feature: 'Contract Type', importance: 0.28 },
    { feature: 'Tenure', importance: 0.22 },
    { feature: 'Monthly Charges', importance: 0.18 },
    { feature: 'Internet Service', importance: 0.12 },
    { feature: 'Total Charges', importance: 0.08 },
    { feature: 'Support Calls', importance: 0.07 },
    { feature: 'Payment Method', importance: 0.05 },
  ].sort((a, b) => a.importance - b.importance);

  const pcaData = Array.from({length: 100}, () => ({
    x: (Math.random() - 0.5) * 10,
    y: (Math.random() - 0.5) * 10,
    z: Math.random() * 100,
    churn: Math.random() > 0.7 ? 1 : 0
  }));

  // Confusion Matrix Simulation (2x2 grid)
  const confusionMatrix = [
    { label: 'True Neg', val: 1042, color: 'var(--status-low)' },
    { label: 'False Pos', val: 124, color: 'var(--status-medium)' },
    { label: 'False Neg', val: 189, color: 'var(--status-high)' },
    { label: 'True Pos', val: 325, color: 'var(--status-low)' },
  ];

  return (
    <div style={{ padding: '2rem 4rem' }}>
      <div style={{ marginBottom: '2rem', display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end' }}>
        <div>
          <h1 className="text-gradient" style={{ fontSize: '2.5rem', marginBottom: '0.5rem' }}>Data Science Lab</h1>
          <p style={{ color: 'var(--text-secondary)' }}>Advanced model explainability and statistical analysis.</p>
        </div>
        <div style={{ display: 'flex', gap: '1rem' }}>
          <select className="glass-panel" style={{ padding: '0.5rem 1rem', color: 'white' }}>
            <option>Random Forest v2.1</option>
            <option>XGBoost (Experimental)</option>
          </select>
        </div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '2rem', marginBottom: '2rem' }}>
        
        {/* ROC Curve */}
        <motion.div className="glass-panel" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
          <h3 style={{ marginBottom: '1.5rem', color: 'var(--text-secondary)' }}>ROC Curve (AUC: 0.89)</h3>
          <div style={{ height: '300px' }}>
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={rocData}>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" />
                <XAxis dataKey="fpr" type="number" domain={[0, 1]} stroke="var(--text-secondary)" label={{ value: 'False Positive Rate', position: 'insideBottom', offset: -5, fill: 'var(--text-secondary)' }} />
                <YAxis type="number" domain={[0, 1]} stroke="var(--text-secondary)" label={{ value: 'True Positive Rate', angle: -90, position: 'insideLeft', fill: 'var(--text-secondary)' }} />
                <Tooltip contentStyle={{ background: 'var(--bg-secondary)', border: '1px solid var(--border-glass)' }} />
                <Line type="monotone" dataKey="tpr" stroke="var(--accent-cyan)" strokeWidth={3} dot={false} />
                <Line type="linear" dataKey="fpr" stroke="var(--text-secondary)" strokeDasharray="5 5" dot={false} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </motion.div>

        {/* Feature Importance */}
        <motion.div className="glass-panel" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}>
          <h3 style={{ marginBottom: '1.5rem', color: 'var(--text-secondary)' }}>SHAP Feature Importance</h3>
          <div style={{ height: '300px' }}>
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={featureImportance} layout="vertical" margin={{ left: 40 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" horizontal={false} />
                <XAxis type="number" stroke="var(--text-secondary)" />
                <YAxis dataKey="feature" type="category" stroke="var(--text-secondary)" tick={{fontSize: 12}} />
                <Tooltip contentStyle={{ background: 'var(--bg-secondary)', border: '1px solid var(--border-glass)' }} />
                <Bar dataKey="importance" fill="var(--accent-purple)" radius={[0, 4, 4, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </motion.div>

        {/* PCA Visualization */}
        <motion.div className="glass-panel" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}>
          <h3 style={{ marginBottom: '1.5rem', color: 'var(--text-secondary)' }}>PCA Cluster Analysis (2D Projection)</h3>
          <div style={{ height: '300px' }}>
            <ResponsiveContainer width="100%" height="100%">
              <ScatterChart margin={{ top: 20, right: 20, bottom: 20, left: 20 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" />
                <XAxis type="number" dataKey="x" name="PC1" stroke="var(--text-secondary)" />
                <YAxis type="number" dataKey="y" name="PC2" stroke="var(--text-secondary)" />
                <ZAxis type="number" dataKey="z" range={[60, 400]} name="Volume" />
                <Tooltip cursor={{ strokeDasharray: '3 3' }} contentStyle={{ background: 'var(--bg-secondary)', border: '1px solid var(--border-glass)' }} />
                <Scatter name="Retained" data={pcaData.filter(d => d.churn===0)} fill="var(--status-low)" opacity={0.6} />
                <Scatter name="Churned" data={pcaData.filter(d => d.churn===1)} fill="var(--status-high)" opacity={0.8} />
              </ScatterChart>
            </ResponsiveContainer>
          </div>
        </motion.div>

        {/* Confusion Matrix */}
        <motion.div className="glass-panel" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }}>
          <h3 style={{ marginBottom: '1.5rem', color: 'var(--text-secondary)' }}>Confusion Matrix</h3>
          <div style={{ height: '300px', display: 'grid', gridTemplateColumns: '1fr 1fr', gridTemplateRows: '1fr 1fr', gap: '0.5rem', padding: '1rem' }}>
            {confusionMatrix.map((item, i) => (
              <div key={i} style={{ 
                background: 'rgba(0,0,0,0.3)', 
                border: `1px solid ${item.color}`, 
                borderRadius: '8px', 
                display: 'flex', 
                flexDirection: 'column', 
                alignItems: 'center', 
                justifyContent: 'center' 
              }}>
                <div style={{ fontSize: '1rem', color: 'var(--text-secondary)', marginBottom: '0.5rem' }}>{item.label}</div>
                <div style={{ fontSize: '2.5rem', fontWeight: 700, color: item.color }}>{item.val}</div>
              </div>
            ))}
          </div>
        </motion.div>

      </div>
    </div>
  );
};

export default Analytics;
