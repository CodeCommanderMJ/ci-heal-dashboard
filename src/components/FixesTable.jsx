import React, { useState } from 'react';

const bugColors = {
  LINTING: '#f59e0b',
  SYNTAX: '#ef4444',
  LOGIC: '#8b5cf6',
  TYPE_ERROR: '#3b82f6',
  IMPORT: '#06b6d4',
  INDENTATION: '#10b981',
};

const FixesTable = ({ fixes }) => {
  const [filter, setFilter] = useState('ALL');
  const bugTypes = ['ALL', 'LINTING', 'SYNTAX', 'LOGIC', 'TYPE_ERROR', 'IMPORT', 'INDENTATION'];
  const filtered = filter === 'ALL' ? fixes : fixes.filter(f => f.bugType === filter);

  return (
    <section className="card fixes-section">
      <div className="card-header">
        <div className="card-icon card-icon--green">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M14 2H6a2 2 0 00-2 2v16a2 2 0 002 2h12a2 2 0 002-2V8z"/><polyline points="14 2 14 8 20 8"/>
            <line x1="16" y1="13" x2="8" y2="13"/><line x1="16" y1="17" x2="8" y2="17"/>
          </svg>
        </div>
        <h2 className="card-title">Fixes Applied</h2>
        <span className="fix-count">{fixes.filter(f => f.status === 'fixed').length}/{fixes.length} Fixed</span>
      </div>
      <div className="filter-tabs">
        {bugTypes.map(type => (
          <button key={type} className={`filter-tab ${filter === type ? 'filter-tab--active' : ''}`}
            onClick={() => setFilter(type)}
            style={filter === type && type !== 'ALL' ? { borderColor: bugColors[type], color: bugColors[type] } : {}}>
            {type}
          </button>
        ))}
      </div>
      <div className="table-wrapper">
        <table className="fixes-table">
          <thead>
            <tr>
              <th>File</th>
              <th>Bug Type</th>
              <th>Line</th>
              <th>Commit Message</th>
              <th>Status</th>
            </tr>
          </thead>
          <tbody>
            {filtered.map((fix, i) => (
              <tr key={i} className={`table-row table-row--${fix.status}`}>
                <td className="cell-file">
                  <code>{fix.file}</code>
                </td>
                <td>
                  <span className="bug-badge" style={{ color: bugColors[fix.bugType], borderColor: bugColors[fix.bugType] + '44', background: bugColors[fix.bugType] + '18' }}>
                    {fix.bugType}
                  </span>
                </td>
                <td className="cell-line">{fix.line}</td>
                <td className="cell-commit">
                  <span className="commit-prefix">[AI-AGENT]</span>
                  {fix.commit.replace('[AI-AGENT]', '')}
                </td>
                <td>
                  <span className={`fix-status fix-status--${fix.status}`}>
                    {fix.status === 'fixed' ? '✓ Fixed' : '✗ Failed'}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
};

export default FixesTable;
