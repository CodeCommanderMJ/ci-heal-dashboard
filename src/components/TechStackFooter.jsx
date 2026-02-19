/**
 * TechStackFooter.jsx
 * Displays tech stack badges at the bottom of the dashboard.
 */

const TECH_STACK = [
  { icon: '⚛️', label: 'React 18', color: '#61dafb' },
  { icon: '🟢', label: 'Node.js', color: '#68a063' },
  { icon: '🐳', label: 'Docker', color: '#2496ed' },
  { icon: '🕸️', label: 'LangGraph', color: '#8b5cf6' },
  { icon: '🤖', label: 'CrewAI', color: '#f59e0b' },
  { icon: '📊', label: 'Recharts', color: '#3b82f6' },
  { icon: '🔷', label: 'TypeScript', color: '#3178c6' },
  { icon: '⚡', label: 'Vite', color: '#646cff' },
];

export default function TechStackFooter() {
  return (
    <footer>
      <div className="section-divider" style={{ marginTop: '40px' }} />
      <div className="tech-stack">
        {TECH_STACK.map((tech) => (
          <div key={tech.label} className="tech-badge">
            <span className="tech-icon">{tech.icon}</span>
            <span>{tech.label}</span>
          </div>
        ))}
      </div>
      <p className="footer-tagline">
        Powered by AI · Built for Hackathon 2025 · Autonomous CI/CD Healing Agent
      </p>
    </footer>
  );
}
