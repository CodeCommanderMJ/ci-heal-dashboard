import React from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Cell, ResponsiveContainer } from 'recharts';
import { useTheme } from '../context/ThemeContext';

const CustomTooltip = ({ active, payload, label }) => {
  if (active && payload && payload.length) {
    return (
      <div className="chart-tooltip">
        <p className="tooltip-label">{label}</p>
        <p className="tooltip-value">{payload[0].value > 0 ? `+${payload[0].value}` : payload[0].value}</p>
      </div>
    );
  }
  return null;
};

const ScorePanel = ({ data, chartData }) => {
  const { theme } = useTheme();
  const gridColor = theme === 'dark' ? '#2a2a3e' : '#e2e8f0';
  const axisColor = theme === 'dark' ? '#6b7280' : '#94a3b8';

  return (
    <section className="card score-panel">
      <div className="card-header">
        <div className="card-icon card-icon--cyan">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <line x1="18" y1="20" x2="18" y2="10"/><line x1="12" y1="20" x2="12" y2="4"/>
            <line x1="6" y1="20" x2="6" y2="14"/>
          </svg>
        </div>
        <h2 className="card-title">Score Breakdown</h2>
      </div>
      <div className="score-display">
        <div className="score-items">
          <div className="score-row">
            <span>Base Score</span>
            <span className="score-num score-num--neutral">+{data.baseScore}</span>
          </div>
          <div className="score-row">
            <span>Speed Bonus</span>
            <span className="score-num score-num--green">+{data.speedBonus}</span>
          </div>
          <div className="score-row">
            <span>Efficiency Penalty</span>
            <span className="score-num score-num--red">{data.efficiencyPenalty}</span>
          </div>
          <div className="score-row score-row--final">
            <span>Final Score</span>
            <span className="score-num score-num--final">{data.finalScore}</span>
          </div>
        </div>
        <div className="score-circle">
          <svg viewBox="0 0 120 120" className="score-ring">
            <circle cx="60" cy="60" r="50" fill="none" stroke={gridColor} strokeWidth="10"/>
            <circle cx="60" cy="60" r="50" fill="none" stroke="url(#scoreGrad)" strokeWidth="10"
              strokeDasharray={`${2 * Math.PI * 50 * Math.min(data.finalScore / 120, 1)} ${2 * Math.PI * 50}`}
              strokeDashoffset={2 * Math.PI * 50 * 0.25}
              strokeLinecap="round"/>
            <defs>
              <linearGradient id="scoreGrad" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#6366f1"/>
                <stop offset="100%" stopColor="#22d3ee"/>
              </linearGradient>
            </defs>
          </svg>
          <div className="score-center">
            <span className="score-big">{data.finalScore}</span>
            <span className="score-label-sm">pts</span>
          </div>
        </div>
      </div>
      <div className="chart-container">
        <ResponsiveContainer width="100%" height={180}>
          <BarChart data={chartData} margin={{ top: 5, right: 10, left: -20, bottom: 5 }}>
            <CartesianGrid strokeDasharray="3 3" stroke={gridColor} />
            <XAxis dataKey="name" tick={{ fill: axisColor, fontSize: 11 }} axisLine={false} tickLine={false} />
            <YAxis tick={{ fill: axisColor, fontSize: 11 }} axisLine={false} tickLine={false} />
            <Tooltip content={<CustomTooltip />} />
            <Bar dataKey="value" radius={[4, 4, 0, 0]}>
              {chartData.map((entry, index) => (
                <Cell key={index} fill={entry.fill} />
              ))}
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </div>
    </section>
  );
};

export default ScorePanel;
