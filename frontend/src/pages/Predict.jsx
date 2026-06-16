import React, { useState } from 'react';
import axios from 'axios';
import { motion } from 'framer-motion';
import { ShieldAlert, Cpu, AlertTriangle, TrendingDown } from 'lucide-react';

const Predict = () => {
  const [formData, setFormData] = useState({
    Age: 35,
    Gender: 'Female',
    Tenure: 12,
    MonthlyCharges: 65.50,
    TotalCharges: 786.00,
    ContractType: 'Month-to-month',
    InternetServiceType: 'DSL',
    PaymentMethod: 'Electronic check',
    CustomerSupportCalls: 2,
    SatisfactionScore: 3,
    model_name: 'Random Forest'
  });

  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handlePredict = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const res = await axios.post('http://localhost:8000/api/predict', formData);
      setResult(res.data.data);
    } catch (err) {
      console.error(err);
      alert("Error generating prediction. Make sure to train the selected model first.");
    }
    setLoading(false);
  };

  const CircularProgress = ({ probability, color }) => {
    const radius = 60;
    const circumference = 2 * Math.PI * radius;
    const strokeDashoffset = circumference - (probability / 100) * circumference;

    return (
      <div style={{ position: 'relative', width: '160px', height: '160px', margin: '0 auto 2rem auto' }}>
        <svg width="160" height="160" viewBox="0 0 160 160" style={{ transform: 'rotate(-90deg)' }}>
          <circle cx="80" cy="80" r={radius} fill="transparent" stroke="rgba(255,255,255,0.05)" strokeWidth="12" />
          <motion.circle 
            cx="80" cy="80" r={radius} 
            fill="transparent" 
            stroke={color} 
            strokeWidth="12" 
            strokeDasharray={circumference}
            initial={{ strokeDashoffset: circumference }}
            animate={{ strokeDashoffset }}
            transition={{ duration: 1.5, ease: "easeOut" }}
            strokeLinecap="round"
          />
        </svg>
        <div style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center', flexDirection: 'column' }}>
          <span style={{ fontSize: '2.5rem', fontWeight: 700, color: 'white' }}>{probability}%</span>
        </div>
      </div>
    );
  };

  return (
    <div style={{ padding: '4rem 6rem', display: 'flex', gap: '4rem' }}>
      <div style={{ flex: '1.2' }}>
        <h1 className="text-gradient">Prediction Engine</h1>
        <p style={{ marginTop: '1rem', color: 'var(--text-secondary)', marginBottom: '2rem' }}>
          Real-time machine learning inference to calculate individual churn risk and prescribe retention strategies.
        </p>

        <form onSubmit={handlePredict} className="glass-panel" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.5rem', padding: '2rem' }}>
          <div style={{ gridColumn: 'span 2', display: 'flex', gap: '1rem', alignItems: 'center', marginBottom: '1rem', borderBottom: '1px solid var(--border-glass)', paddingBottom: '1rem' }}>
            <Cpu className="text-gradient" size={24} />
            <select name="model_name" value={formData.model_name} onChange={handleChange} style={{ padding: '0.5rem', borderRadius: '8px', background: 'var(--bg-secondary)', color: 'white', border: '1px solid var(--border-glass)' }}>
              <option value="Random Forest">Random Forest (Recommended)</option>
              <option value="XGBoost">XGBoost Classifier</option>
              <option value="Logistic Regression">Logistic Regression</option>
            </select>
            <span style={{ fontSize: '0.85rem', color: 'var(--text-secondary)' }}>Model Selection</span>
          </div>

          <div>
            <label style={{ display: 'block', marginBottom: '0.5rem', color: 'var(--text-secondary)', fontSize: '0.9rem' }}>Age</label>
            <input type="number" name="Age" value={formData.Age} onChange={handleChange} style={{ width: '100%', padding: '0.8rem', borderRadius: '8px', background: 'rgba(0,0,0,0.2)', color: 'white', border: '1px solid var(--border-glass)' }} />
          </div>
          <div>
            <label style={{ display: 'block', marginBottom: '0.5rem', color: 'var(--text-secondary)', fontSize: '0.9rem' }}>Gender</label>
            <select name="Gender" value={formData.Gender} onChange={handleChange} style={{ width: '100%', padding: '0.8rem', borderRadius: '8px', background: 'rgba(0,0,0,0.2)', color: 'white', border: '1px solid var(--border-glass)' }}>
              <option>Male</option>
              <option>Female</option>
            </select>
          </div>
          <div>
            <label style={{ display: 'block', marginBottom: '0.5rem', color: 'var(--text-secondary)', fontSize: '0.9rem' }}>Tenure (Months)</label>
            <input type="number" name="Tenure" value={formData.Tenure} onChange={handleChange} style={{ width: '100%', padding: '0.8rem', borderRadius: '8px', background: 'rgba(0,0,0,0.2)', color: 'white', border: '1px solid var(--border-glass)' }} />
          </div>
          <div>
            <label style={{ display: 'block', marginBottom: '0.5rem', color: 'var(--text-secondary)', fontSize: '0.9rem' }}>Contract Type</label>
            <select name="ContractType" value={formData.ContractType} onChange={handleChange} style={{ width: '100%', padding: '0.8rem', borderRadius: '8px', background: 'rgba(0,0,0,0.2)', color: 'white', border: '1px solid var(--border-glass)' }}>
              <option>Month-to-month</option>
              <option>One year</option>
              <option>Two year</option>
            </select>
          </div>
          <div>
            <label style={{ display: 'block', marginBottom: '0.5rem', color: 'var(--text-secondary)', fontSize: '0.9rem' }}>Monthly Charges (₹)</label>
            <input type="number" step="0.01" name="MonthlyCharges" value={formData.MonthlyCharges} onChange={handleChange} style={{ width: '100%', padding: '0.8rem', borderRadius: '8px', background: 'rgba(0,0,0,0.2)', color: 'white', border: '1px solid var(--border-glass)' }} />
          </div>
          <div>
            <label style={{ display: 'block', marginBottom: '0.5rem', color: 'var(--text-secondary)', fontSize: '0.9rem' }}>Total Charges (₹)</label>
            <input type="number" step="0.01" name="TotalCharges" value={formData.TotalCharges} onChange={handleChange} style={{ width: '100%', padding: '0.8rem', borderRadius: '8px', background: 'rgba(0,0,0,0.2)', color: 'white', border: '1px solid var(--border-glass)' }} />
          </div>
          <div>
            <label style={{ display: 'block', marginBottom: '0.5rem', color: 'var(--text-secondary)', fontSize: '0.9rem' }}>Internet Service</label>
            <select name="InternetServiceType" value={formData.InternetServiceType} onChange={handleChange} style={{ width: '100%', padding: '0.8rem', borderRadius: '8px', background: 'rgba(0,0,0,0.2)', color: 'white', border: '1px solid var(--border-glass)' }}>
              <option>DSL</option>
              <option>Fiber optic</option>
              <option>No</option>
            </select>
          </div>
          <div>
            <label style={{ display: 'block', marginBottom: '0.5rem', color: 'var(--text-secondary)', fontSize: '0.9rem' }}>Payment Method</label>
            <select name="PaymentMethod" value={formData.PaymentMethod} onChange={handleChange} style={{ width: '100%', padding: '0.8rem', borderRadius: '8px', background: 'rgba(0,0,0,0.2)', color: 'white', border: '1px solid var(--border-glass)' }}>
              <option>Electronic check</option>
              <option>Mailed check</option>
              <option>Bank transfer</option>
              <option>Credit card</option>
            </select>
          </div>
          <div>
            <label style={{ display: 'block', marginBottom: '0.5rem', color: 'var(--text-secondary)', fontSize: '0.9rem' }}>Support Calls</label>
            <input type="number" name="CustomerSupportCalls" value={formData.CustomerSupportCalls} onChange={handleChange} style={{ width: '100%', padding: '0.8rem', borderRadius: '8px', background: 'rgba(0,0,0,0.2)', color: 'white', border: '1px solid var(--border-glass)' }} />
          </div>
          <div>
            <label style={{ display: 'block', marginBottom: '0.5rem', color: 'var(--text-secondary)', fontSize: '0.9rem' }}>Satisfaction (1-5)</label>
            <input type="number" min="1" max="5" name="SatisfactionScore" value={formData.SatisfactionScore} onChange={handleChange} style={{ width: '100%', padding: '0.8rem', borderRadius: '8px', background: 'rgba(0,0,0,0.2)', color: 'white', border: '1px solid var(--border-glass)' }} />
          </div>
          
          <div style={{ gridColumn: 'span 2', marginTop: '1rem' }}>
             <button type="submit" className="btn-primary" style={{ width: '100%', padding: '1rem', fontSize: '1.1rem' }} disabled={loading}>
               {loading ? 'Running Inference Algorithm...' : 'Calculate Churn Risk'}
             </button>
          </div>
        </form>
      </div>

      <div style={{ flex: '1', paddingTop: '5.5rem' }}>
        {result ? (
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="glass-card" 
            style={{ padding: '2rem', display: 'flex', flexDirection: 'column' }}
          >
            <div style={{ textAlign: 'center', marginBottom: '1rem' }}>
              <h2 style={{ color: 'var(--text-secondary)', fontSize: '1.1rem', textTransform: 'uppercase', letterSpacing: '1px' }}>Churn Probability</h2>
              <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', marginTop: '0.5rem' }}>Confidence Score: {result.confidence_score}%</p>
            </div>
            
            <CircularProgress 
              probability={result.churn_probability} 
              color={result.risk_category.includes('High') || result.risk_category.includes('Critical') ? 'var(--status-high)' : 'var(--status-low)'} 
            />

            <div style={{ display: 'flex', justifyContent: 'center', marginBottom: '2rem' }}>
              <span className="badge" style={{ 
                margin: 0, 
                borderColor: result.risk_category.includes('High') || result.risk_category.includes('Critical') ? 'var(--status-high)' : 'var(--status-low)', 
                color: result.risk_category.includes('High') || result.risk_category.includes('Critical') ? 'var(--status-high)' : 'var(--status-low)', 
                background: result.risk_category.includes('High') || result.risk_category.includes('Critical') ? 'rgba(239,68,68,0.1)' : 'rgba(16,185,129,0.1)' 
              }}>
                {result.risk_category}
              </span>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem', marginBottom: '2rem' }}>
              <div style={{ background: 'rgba(0,0,0,0.2)', padding: '1rem', borderRadius: '8px', border: '1px solid var(--border-glass)' }}>
                <div style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', marginBottom: '0.5rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}><TrendingDown size={14}/> Revenue Risk</div>
                <div style={{ fontSize: '1.5rem', fontWeight: 600 }}>₹{(result.revenue_impact * 83).toLocaleString(undefined, {minimumFractionDigits: 2, maximumFractionDigits: 2})}</div>
              </div>
              <div style={{ background: 'rgba(0,0,0,0.2)', padding: '1rem', borderRadius: '8px', border: '1px solid var(--border-glass)' }}>
                <div style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', marginBottom: '0.5rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}><AlertTriangle size={14}/> Top Risk Factor</div>
                <div style={{ fontSize: '1.1rem', fontWeight: 500 }}>{formData.ContractType === 'Month-to-month' ? 'Contract Type' : formData.InternetServiceType === 'Fiber optic' ? 'Internet Service' : 'Support Calls'}</div>
              </div>
            </div>
            
            <div style={{ borderTop: '1px solid var(--border-glass)', paddingTop: '1.5rem' }}>
              <h3 style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: 'var(--text-primary)', marginBottom: '1rem', fontSize: '1.1rem' }}>
                <ShieldAlert size={18} className="text-gradient" /> 
                AI Recommended Action
              </h3>
              <p style={{ lineHeight: '1.6', color: 'var(--text-secondary)', background: 'rgba(139, 92, 246, 0.1)', padding: '1rem', borderRadius: '8px', borderLeft: '4px solid var(--accent-purple)' }}>
                {result.recommendation}
              </p>
            </div>
          </motion.div>
        ) : (
          <div className="glass-panel" style={{ height: '100%', minHeight: '500px', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', color: 'var(--text-secondary)', gap: '1rem' }}>
             <Cpu size={48} style={{ opacity: 0.2 }} />
             <p>Awaiting input parameters to run inference...</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default Predict;
