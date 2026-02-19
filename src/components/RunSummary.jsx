import React from 'react';

const StatItem = ({ label, value, accent }) => (
  <div className={`stat-item ${accent ? `stat-item--${accent}` : ''}`}>
    <span className="stat-label">{label}</span>
    <span className="stat-value">{value}</span>
  </div>
);

const RunSummary = ({ data }) => {
  const isPassed = data.status === 'PASSED';
  return (
    <section className="card run-summary">
      <div className="card-header">
        <div className="card-icon card-icon--purple">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M9 11l3 3L22 4"/><path d="M21 12v7a2 2 0 01-2 2H5a2 2 0 01-2-2V5a2 2 0 012-2h11"/>
          </svg>
        </div>
        <h2 className="card-title">Run Summary</h2>
        <span className={`status-badge ${isPassed ? 'status-badge--pass' : 'status-badge--fail'}`}>
          {isPassed ? '✓ PASSED' : '✗ FAILED'}
        </span>
      </div>
      <div className="summary-repo">
        <span className="repo-label">Repository</span>
        <a className="repo-url" href={data.repoUrl} target="_blank" rel="noreferrer">{data.repoUrl}</a>
      </div>
      <div className="summary-branch">
        <span className="branch-label">Generated Branch</span>
        <code className="branch-name">{data.branchName}</code>
      </div>
      <div className="stats-grid">
        <StatItem label="Total Failures" value={data.totalFailures} accent="red" />
        <StatItem label="Fixes Applied" value={data.totalFixes} accent="green" />
        <StatItem label="Time Taken" value={data.timeTaken} />
        <StatItem label="Success Rate" value={`${Math.round((data.totalFixes / data.totalFailures) * 100)}%`} accent="blue" />
      </div>
    </section>
  );
};

export default RunSummary;
