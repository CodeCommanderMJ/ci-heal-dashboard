import React from 'react';

const Timeline = ({ timeline }) => {
  return (
    <section className="card timeline-section">
      <div className="card-header">
        <div className="card-icon card-icon--amber">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/>
          </svg>
        </div>
        <h2 className="card-title">CI/CD Timeline</h2>
      </div>
      <div className="timeline">
        {timeline.map((item, i) => (
          <div key={i} className="timeline-item">
            <div className="timeline-connector">
              <div className={`timeline-dot timeline-dot--${item.status}`}></div>
              {i < timeline.length - 1 && <div className="timeline-line"></div>}
            </div>
            <div className="timeline-content">
              <div className="timeline-header">
                <span className="timeline-iter">Iteration {item.iteration}</span>
                <span className={`tl-badge tl-badge--${item.status}`}>
                  {item.status === 'passed' ? '✓ PASSED' : '✗ FAILED'}
                </span>
                <span className="retry-count">{item.retries} retries</span>
                <span className="tl-time">{item.timestamp}</span>
              </div>
              <p className="timeline-detail">{item.details}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Timeline;
