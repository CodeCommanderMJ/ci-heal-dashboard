/**
 * InputPanel.jsx
 * Form inputs for repo URL, team info, and agent trigger.
 */

export default function InputPanel({ formData, onChange, onRun, loading }) {
  const handleSubmit = (e) => {
    e.preventDefault();
    onRun();
  };

  return (
    <div className="card fade-in stagger-1">
      <div className="card-title">
        <span className="card-title-icon">🔧</span>
        Configure Agent Run
      </div>

      <form onSubmit={handleSubmit}>
        <div className="input-section">
          {/* GitHub Repository URL */}
          <div className="input-group input-full">
            <label className="input-label" htmlFor="repoUrl">
              GitHub Repository URL
            </label>
            <input
              id="repoUrl"
              type="url"
              className="input-field"
              placeholder="https://github.com/your-org/your-repo"
              value={formData.repoUrl}
              onChange={(e) => onChange('repoUrl', e.target.value)}
              required
              disabled={loading}
            />
          </div>

          {/* Team Name */}
          <div className="input-group">
            <label className="input-label" htmlFor="teamName">
              Team Name
            </label>
            <input
              id="teamName"
              type="text"
              className="input-field"
              placeholder="e.g. ByteForce"
              value={formData.teamName}
              onChange={(e) => onChange('teamName', e.target.value)}
              required
              disabled={loading}
            />
          </div>

          {/* Team Leader Name */}
          <div className="input-group">
            <label className="input-label" htmlFor="leaderName">
              Team Leader Name
            </label>
            <input
              id="leaderName"
              type="text"
              className="input-field"
              placeholder="e.g. Aryan Shah"
              value={formData.leaderName}
              onChange={(e) => onChange('leaderName', e.target.value)}
              required
              disabled={loading}
            />
          </div>

          {/* Run Agent Button */}
          <button
            type="submit"
            className="run-btn"
            disabled={loading || !formData.repoUrl || !formData.teamName || !formData.leaderName}
          >
            {loading ? (
              <>
                <span className="spinner" />
                Agent Running...
              </>
            ) : (
              <>
                ▶ Run Healing Agent
              </>
            )}
          </button>
        </div>
      </form>
    </div>
  );
}
