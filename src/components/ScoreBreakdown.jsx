/**
 * ScoreBreakdown.jsx
 * Displays scoring breakdown with a Recharts bar chart.
 */

import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  Cell,
} from 'recharts';
import { getScoreChartData } from '../data/mockData';

/* Custom tooltip for the chart */
const CustomTooltip = ({ active, payload, label }) => {
  if (active && payload && payload.length) {
    return (
      <div style={{
        background: 'var(--bg-card)',
        border: '1px solid var(--border-accent)',
        borderRadius: 'var(--radius-sm)',
        padding: '10px 14px',
        fontSize: '12px',
        color: 'var(--text-primary)',
        backdropFilter: 'blur(12px)',
      }}>
        <div style={{ fontWeight: 700 }}>{label}</div>
        <div style={{ color: 'var(--text-accent)', fontFamily: 'var(--font-display)', fontSize: '16px', fontWeight: 800 }}>
          {payload[0].value} pts
        </div>
      </div>
    );
  }
  return null;
};

export default function ScoreBreakdown({ score }) {
  if (!score) return null;

  const chartData = getScoreChartData(score);

  return (
    <div className="card fade-in stagger-3">
      <div className="card-title">
        <span className="card-title-icon">🏆</span>
        Score Breakdown
      </div>

      <div className="score-layout">
        {/* Score rows */}
        <div>
          <div className="score-items">
            <div className="score-row">
              <span className="score-row-label">
                <span className="score-dot" style={{ background: '#3b82f6' }} />
                Base Score
              </span>
              <span className="score-row-value neutral">{score.base} pts</span>
            </div>

            <div className="score-row">
              <span className="score-row-label">
                <span className="score-dot" style={{ background: '#10b981' }} />
                Speed Bonus
              </span>
              <span className="score-row-value positive">+{score.speedBonus} pts</span>
            </div>

            <div className="score-row">
              <span className="score-row-label">
                <span className="score-dot" style={{ background: '#ef4444' }} />
                Efficiency Penalty
              </span>
              <span className="score-row-value negative">{score.efficiencyPenalty} pts</span>
            </div>
          </div>

          {/* Final score display */}
          <div className="final-score-display" style={{ marginTop: '16px' }}>
            <div className="score-number">{score.final}</div>
            <div className="score-label">Final Score</div>
          </div>
        </div>

        {/* Recharts Bar Chart */}
        <div className="chart-container">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={chartData} barSize={32} margin={{ top: 10, right: 0, left: -20, bottom: 5 }}>
              <XAxis
                dataKey="name"
                tick={{ fill: 'var(--text-muted)', fontSize: 10, fontFamily: 'var(--font-mono)' }}
                axisLine={false}
                tickLine={false}
              />
              <YAxis
                tick={{ fill: 'var(--text-muted)', fontSize: 10, fontFamily: 'var(--font-mono)' }}
                axisLine={false}
                tickLine={false}
              />
              <Tooltip content={<CustomTooltip />} cursor={{ fill: 'rgba(255,255,255,0.04)' }} />
              <Bar dataKey="value" radius={[6, 6, 0, 0]}>
                {chartData.map((entry, i) => (
                  <Cell key={i} fill={entry.fill} fillOpacity={0.85} />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
}
