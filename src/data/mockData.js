export const mockRunData = {
  repoUrl: 'https://github.com/team-alpha/microservice-api',
  branchName: 'ALPHATEAM_JOHN_AI_Fix',
  totalFailures: 14,
  totalFixes: 12,
  status: 'PASSED',
  timeTaken: '4m 32s',
  baseScore: 100,
  speedBonus: 18,
  efficiencyPenalty: -8,
  finalScore: 110,
};

export const mockFixes = [
  { file: 'src/api/routes.js', bugType: 'SYNTAX', line: 42, commit: '[AI-AGENT] fix: corrected missing bracket in route handler', status: 'fixed' },
  { file: 'src/utils/parser.ts', bugType: 'TYPE_ERROR', line: 87, commit: '[AI-AGENT] fix: resolved type mismatch in parseResponse()', status: 'fixed' },
  { file: 'src/components/Card.jsx', bugType: 'IMPORT', line: 3, commit: '[AI-AGENT] fix: removed unused React import (React 17+)', status: 'fixed' },
  { file: 'tests/unit/auth.test.js', bugType: 'LOGIC', line: 115, commit: '[AI-AGENT] fix: corrected assertion in auth token test', status: 'fixed' },
  { file: 'src/db/connector.js', bugType: 'LINTING', line: 28, commit: '[AI-AGENT] style: removed trailing whitespace and unused vars', status: 'fixed' },
  { file: 'src/middleware/auth.js', bugType: 'INDENTATION', line: 56, commit: '[AI-AGENT] style: standardized 2-space indentation', status: 'fixed' },
  { file: 'src/api/webhooks.js', bugType: 'SYNTAX', line: 201, commit: '[AI-AGENT] fix: missing semicolon in async handler', status: 'fixed' },
  { file: 'src/models/User.ts', bugType: 'TYPE_ERROR', line: 34, commit: '[AI-AGENT] fix: added null check for optional user fields', status: 'fixed' },
  { file: 'src/utils/logger.js', bugType: 'LINTING', line: 12, commit: '[AI-AGENT] style: fixed eslint no-console warnings', status: 'fixed' },
  { file: 'src/config/env.js', bugType: 'IMPORT', line: 7, commit: '[AI-AGENT] fix: corrected dotenv import path', status: 'fixed' },
  { file: 'src/api/payments.js', bugType: 'LOGIC', line: 178, commit: '[AI-AGENT] fix: fixed off-by-one error in retry logic', status: 'failed' },
  { file: 'src/queue/worker.ts', bugType: 'TYPE_ERROR', line: 93, commit: '[AI-AGENT] fix: resolve Promise<void> return type mismatch', status: 'failed' },
];

export const mockTimeline = [
  { iteration: 1, status: 'failed', retries: '1/5', timestamp: '14:02:11', details: '7 lint errors detected' },
  { iteration: 2, status: 'failed', retries: '2/5', timestamp: '14:03:04', details: '4 syntax errors remaining' },
  { iteration: 3, status: 'failed', retries: '3/5', timestamp: '14:04:18', details: 'Type errors in 2 files' },
  { iteration: 4, status: 'passed', retries: '4/5', timestamp: '14:05:51', details: 'All critical errors resolved' },
  { iteration: 5, status: 'passed', retries: '5/5', timestamp: '14:06:43', details: 'CI/CD pipeline fully green' },
];

export const scoreChartData = [
  { name: 'Base Score', value: 100, fill: '#6366f1' },
  { name: 'Speed Bonus', value: 18, fill: '#22d3ee' },
  { name: 'Efficiency Penalty', value: -8, fill: '#f43f5e' },
  { name: 'Final Score', value: 110, fill: '#10b981' },
];
