import React, { useState } from 'react';

const InputSection = ({ onRun, loading }) => {
  const [repoUrl, setRepoUrl] = useState('https://github.com/team-alpha/microservice-api');
  const [teamName, setTeamName] = useState('AlphaTeam');
  const [leaderName, setLeaderName] = useState('John');

  const handleSubmit = (e) => {
    e.preventDefault();
    onRun({ repoUrl, teamName, leaderName });
  };

  return (
    <section className="card input-section">
      <div className="card-header">
        <div className="card-icon card-icon--blue">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <polyline points="16 18 22 12 16 6"/><polyline points="8 6 2 12 8 18"/>
          </svg>
        </div>
        <h2 className="card-title">Configure Agent Run</h2>
      </div>
      <form className="input-grid" onSubmit={handleSubmit}>
        <div className="form-group">
          <label className="form-label">GitHub Repository URL</label>
          <input className="form-input" type="url" value={repoUrl} onChange={e => setRepoUrl(e.target.value)} placeholder="https://github.com/org/repo" required />
        </div>
        <div className="form-group">
          <label className="form-label">Team Name</label>
          <input className="form-input" type="text" value={teamName} onChange={e => setTeamName(e.target.value)} placeholder="AlphaTeam" required />
        </div>
        <div className="form-group">
          <label className="form-label">Team Leader Name</label>
          <input className="form-input" type="text" value={leaderName} onChange={e => setLeaderName(e.target.value)} placeholder="John" required />
        </div>
        <div className="form-submit">
          <button className="run-btn" type="submit" disabled={loading}>
            {loading ? (
              <>
                <span className="spinner"></span>
                Running Agent...
              </>
            ) : (
              <>
                <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                  <polygon points="5 3 19 12 5 21 5 3"/>
                </svg>
                Run Healing Agent
              </>
            )}
          </button>
        </div>
      </form>
    </section>
  );
};

export default InputSection;
