import React from 'react';

const techStack = [
  { name: 'React', color: '#61dafb', icon: '⚛️' },
  { name: 'Node.js', color: '#68a063', icon: '🟢' },
  { name: 'Docker', color: '#2496ed', icon: '🐳' },
  { name: 'LangGraph', color: '#f59e0b', icon: '🧠' },
  { name: 'GitHub Actions', color: '#6366f1', icon: '⚡' },
  { name: 'OpenAI GPT-4', color: '#10b981', icon: '🤖' },
];

const TechFooter = () => (
  <footer className="tech-footer">
    <div className="footer-inner">
      <p className="footer-label">Powered By</p>
      <div className="tech-badges">
        {techStack.map((tech) => (
          <span key={tech.name} className="tech-badge" style={{ borderColor: tech.color + '55', color: tech.color, background: tech.color + '15' }}>
            <span className="tech-icon">{tech.icon}</span>
            {tech.name}
          </span>
        ))}
      </div>
      <p className="footer-copy">© 2025 Autonomous CI/CD Healing Agent · Built for Hackathon 2025</p>
    </div>
  </footer>
);

export default TechFooter;
