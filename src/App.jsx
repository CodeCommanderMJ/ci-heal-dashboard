import React, { useState } from 'react';
import { ThemeProvider } from './context/ThemeContext';
import Header from './components/Header';
import InputSection from './components/InputSection';
import RunSummary from './components/RunSummary';
import ScorePanel from './components/ScorePanel';
import FixesTable from './components/FixesTable';
import Timeline from './components/Timeline';
import TechFooter from './components/TechFooter';
import { mockRunData, mockFixes, mockTimeline, scoreChartData } from './data/mockData';
import './styles/global.css';

const App = () => {
  const [loading, setLoading] = useState(false);
  const [hasResults, setHasResults] = useState(true); // Show mock data initially
  const [runData, setRunData] = useState(mockRunData);

  const handleRun = ({ repoUrl, teamName, leaderName }) => {
    setLoading(true);
    setHasResults(false);
    setTimeout(() => {
      const branchName = `${teamName.toUpperCase()}_${leaderName.toUpperCase()}_AI_Fix`;
      setRunData({ ...mockRunData, repoUrl, branchName });
      setLoading(false);
      setHasResults(true);
    }, 2800);
  };

  return (
    <ThemeProvider>
      <Header />
      <main className="main-layout">
        <div className="dashboard-grid">
          <InputSection onRun={handleRun} loading={loading} />

          {loading && (
            <div className="card" style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 14, padding: '32px', color: 'var(--text-secondary)' }}>
              <span className="spinner" style={{ width: 24, height: 24, borderWidth: 3 }}></span>
              <span style={{ fontWeight: 600, fontSize: '0.95rem' }}>AI Agent analyzing repository and applying fixes...</span>
            </div>
          )}

          {hasResults && !loading && (
            <>
              <div className="grid-row-1">
                <RunSummary data={runData} />
                <ScorePanel data={runData} chartData={scoreChartData} />
              </div>
              <FixesTable fixes={mockFixes} />
              <Timeline timeline={mockTimeline} />
            </>
          )}
        </div>
      </main>
      <TechFooter />
    </ThemeProvider>
  );
};

export default App;
