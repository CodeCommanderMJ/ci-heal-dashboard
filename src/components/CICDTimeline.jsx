/**
 * CICDTimeline.jsx
 * Visual timeline showing each CI/CD iteration with pass/fail status.
 */

export default function CICDTimeline({ timeline }) {
  if (!timeline) return null;

  const getNodeEmoji = (status) => {
    if (status === 'pass') return '✓';
    if (status === 'fail') return '✗';
    return '◌';
  };

  const getTagClass = (status) => {
    if (status === 'pass') return 'timeline-tag tag-pass';
    if (status === 'fail') return 'timeline-tag tag-fail';
    return 'timeline-tag tag-running';
  };

  const getTagLabel = (status) => {
    if (status === 'pass') return '● PASSED';
    if (status === 'fail') return '● FAILED';
    return '● RUNNING';
  };

  return (
    <div className="card fade-in stagger-5">
      <div className="card-title">
        <span className="card-title-icon">📡</span>
        CI/CD Timeline
      </div>

      <div className="timeline">
        {timeline.map((item, idx) => (
          <div
            key={item.id}
            className="timeline-item"
            style={{ animationDelay: `${0.05 * idx}s` }}
          >
            {/* Status node */}
            <div className={`timeline-node ${item.status}`}>
              {getNodeEmoji(item.status)}
            </div>

            {/* Content */}
            <div className="timeline-content">
              <div className="timeline-title">{item.iteration}</div>
              <div className="timeline-meta">
                <span className={getTagClass(item.status)}>
                  {getTagLabel(item.status)}
                </span>
                <span className="timeline-retry">
                  Retry {item.retries}
                </span>
                <span style={{ fontSize: '11px', color: 'var(--text-muted)' }}>
                  {item.detail}
                </span>
              </div>
            </div>

            {/* Timestamp + Duration */}
            <div className="timeline-time">
              <div>{item.timestamp}</div>
              <div style={{ marginTop: '3px', color: 'var(--text-accent)', fontSize: '10px' }}>
                {item.duration}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
