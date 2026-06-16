import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { motion } from 'framer-motion';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip as RechartsTooltip, ResponsiveContainer, PieChart, Pie, Cell, BarChart, Bar, Legend } from 'recharts';
import { TrendingUp, TrendingDown, Users, DollarSign, Activity, Target } from 'lucide-react';

const Dashboard = () => {
  const [metrics, setMetrics] = useState(null);

  // Mock data for charts
  const trendData = [
    { name: 'Jan', churn: 400, retention: 2400 },
    { name: 'Feb', churn: 300, retention: 1398 },
    { name: 'Mar', churn: 200, retention: 9800 },
    { name: 'Apr', churn: 278, retention: 3908 },
    { name: 'May', churn: 189, retention: 4800 },
    { name: 'Jun', churn: 239, retention: 3800 },
  ];

  const segmentData = [
    { name: 'Enterprise', value: 400, color: '#8b5cf6' },
    { name: 'Mid-Market', value: 300, color: '#3b82f6' },
    { name: 'SMB', value: 300, color: '#06b6d4' },
    { name: 'Startup', value: 200, color: '#10b981' },
  ];

  const riskData = [
    { name: 'Low', value: 60, color: '#10b981' },
    { name: 'Medium', value: 25, color: '#f59e0b' },
    { name: 'High', value: 10, color: '#ef4444' },
    { name: 'Critical', value: 5, color: '#9f1239' },
  ];

  const highRiskCustomers = [
    { id: 'CUST-00912', risk: 'Critical', prob: '94%', revenue: '₹1,00,000', action: 'Offer 20% Discount' },
    { id: 'CUST-08432', risk: 'Critical', prob: '89%', revenue: '₹70,000', action: 'Executive Outreach' },
    { id: 'CUST-01123', risk: 'High', prob: '78%', revenue: '₹1,75,000', action: 'Waive Onboarding Fee' },
    { id: 'CUST-05541', risk: 'High', prob: '72%', revenue: '₹37,000', action: 'Free Feature Upgrade' },
  ];

  useEffect(() => {
    const fetchAnalytics = async () => {
      try {
        const res = await axios.get('http://localhost:8000/api/analytics');
        setMetrics(res.data.data);
      } catch (err) {
        console.error(err);
      }
    };
    fetchAnalytics();
  }, []);

  const KPICard = ({ title, value, icon: Icon, trend, color }) => (
    <motion.div className="glass-panel" whileHover={{ scale: 1.02 }} style={{ padding: '1.5rem', display: 'flex', flexDirection: 'column', gap: '1rem' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', color: 'var(--text-secondary)' }}>
        <span style={{ fontWeight: 500 }}>{title}</span>
        <Icon size={20} color={color} />
      </div>
      <div style={{ fontSize: '2rem', fontWeight: 700 }}>{value}</div>
      <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.85rem', color: trend > 0 ? 'var(--status-low)' : 'var(--status-high)' }}>
        {trend > 0 ? <TrendingUp size={14}/> : <TrendingDown size={14}/>}
        <span>{Math.abs(trend)}% from last month</span>
      </div>
    </motion.div>
  );

  return (
    <div style={{ padding: '2rem 4rem' }}>
      <div style={{ marginBottom: '2rem', display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end' }}>
        <div>
          <h1 className="text-gradient" style={{ fontSize: '2.5rem', marginBottom: '0.5rem' }}>Executive Dashboard</h1>
          <p style={{ color: 'var(--text-secondary)' }}>Real-time business intelligence and retention metrics.</p>
        </div>
        <button className="btn-secondary">Export Report</button>
      </div>

      {/* Row 1: KPI Cards */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '1.5rem', marginBottom: '2rem' }}>
        <KPICard title="Total Customers" value={metrics ? metrics.total_customers : '...'} icon={Users} trend={2.4} color="var(--accent-cyan)" />
        <KPICard title="Active Subscribers" value={metrics ? metrics.active_customers : '...'} icon={Activity} trend={3.1} color="var(--status-low)" />
        <KPICard title="Churned (YTD)" value={metrics ? metrics.churned_customers : '...'} icon={TrendingDown} trend={-1.2} color="var(--status-high)" />
        <KPICard title="Revenue at Risk" value={`₹${metrics ? (metrics.revenue_at_risk * 83).toLocaleString(undefined, {maximumFractionDigits: 0}) : '...'}`} icon={DollarSign} trend={-4.5} color="var(--status-medium)" />
        <KPICard title="Retention Rate" value={`${metrics ? metrics.retention_rate : '...'}%`} icon={Target} trend={1.8} color="var(--accent-purple)" />
        <KPICard title="Avg CLV" value="₹3,50,000" icon={TrendingUp} trend={5.2} color="var(--accent-blue)" />
      </div>

      {/* Row 2: Charts */}
      <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: '1.5rem', marginBottom: '2rem' }}>
        <motion.div className="glass-panel" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.2 }}>
          <h3 style={{ marginBottom: '1.5rem', color: 'var(--text-secondary)' }}>Monthly Retention vs Churn Trend</h3>
          <div style={{ height: '300px' }}>
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={trendData}>
                <defs>
                  <linearGradient id="colorRetention" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#8b5cf6" stopOpacity={0.3}/>
                    <stop offset="95%" stopColor="#8b5cf6" stopOpacity={0}/>
                  </linearGradient>
                  <linearGradient id="colorChurn" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#ef4444" stopOpacity={0.3}/>
                    <stop offset="95%" stopColor="#ef4444" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" />
                <XAxis dataKey="name" stroke="var(--text-secondary)" />
                <YAxis stroke="var(--text-secondary)" />
                <RechartsTooltip contentStyle={{ background: 'var(--bg-secondary)', border: '1px solid var(--border-glass)' }} />
                <Area type="monotone" dataKey="retention" stroke="#8b5cf6" fillOpacity={1} fill="url(#colorRetention)" />
                <Area type="monotone" dataKey="churn" stroke="#ef4444" fillOpacity={1} fill="url(#colorChurn)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </motion.div>

        <motion.div className="glass-panel" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.3 }}>
          <h3 style={{ marginBottom: '1.5rem', color: 'var(--text-secondary)' }}>Customer Segmentation</h3>
          <div style={{ height: '300px' }}>
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie data={segmentData} innerRadius={80} outerRadius={110} paddingAngle={5} dataKey="value">
                  {segmentData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <RechartsTooltip contentStyle={{ background: 'var(--bg-secondary)', border: '1px solid var(--border-glass)' }} />
                <Legend />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </motion.div>
      </div>

      {/* Row 3: More Charts */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.5rem', marginBottom: '2rem' }}>
        <motion.div className="glass-panel" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.4 }}>
          <h3 style={{ marginBottom: '1.5rem', color: 'var(--text-secondary)' }}>Risk Distribution</h3>
          <div style={{ height: '250px' }}>
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={riskData} layout="vertical">
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" horizontal={false}/>
                <XAxis type="number" stroke="var(--text-secondary)"/>
                <YAxis dataKey="name" type="category" stroke="var(--text-secondary)"/>
                <RechartsTooltip cursor={{fill: 'rgba(255,255,255,0.05)'}} contentStyle={{ background: 'var(--bg-secondary)', border: '1px solid var(--border-glass)' }} />
                <Bar dataKey="value" radius={[0, 4, 4, 0]}>
                  {riskData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </motion.div>

        <motion.div className="glass-panel" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.5 }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '1.5rem' }}>
            <h3 style={{ color: 'var(--text-secondary)' }}>High Risk Customers Action Center</h3>
            <span className="badge" style={{ margin: 0, fontSize: '0.75rem', borderColor: 'var(--status-high)', color: 'var(--status-high)', background: 'rgba(239,68,68,0.1)' }}>Attention Needed</span>
          </div>
          <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left' }}>
            <thead>
              <tr style={{ borderBottom: '1px solid var(--border-glass)', color: 'var(--text-secondary)' }}>
                <th style={{ padding: '0.75rem 0' }}>Customer ID</th>
                <th style={{ padding: '0.75rem 0' }}>Probability</th>
                <th style={{ padding: '0.75rem 0' }}>MRR Risk</th>
                <th style={{ padding: '0.75rem 0' }}>AI Recommendation</th>
              </tr>
            </thead>
            <tbody>
              {highRiskCustomers.map((cust, i) => (
                <tr key={i} style={{ borderBottom: '1px solid rgba(255,255,255,0.05)' }}>
                  <td style={{ padding: '1rem 0', fontWeight: 600 }}>{cust.id}</td>
                  <td style={{ padding: '1rem 0', color: cust.risk === 'Critical' ? 'var(--status-critical)' : 'var(--status-high)' }}>{cust.prob}</td>
                  <td style={{ padding: '1rem 0' }}>{cust.revenue}</td>
                  <td style={{ padding: '1rem 0' }}>
                    <button style={{ background: 'rgba(139, 92, 246, 0.1)', color: 'var(--accent-purple)', border: '1px solid rgba(139, 92, 246, 0.3)', padding: '0.4rem 0.8rem', borderRadius: '4px', cursor: 'pointer' }}>
                      {cust.action}
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </motion.div>
      </div>

    </div>
  );
};

export default Dashboard;
