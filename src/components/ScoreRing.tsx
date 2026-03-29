import React from 'react';

interface ScoreRingProps {
  score: number;
}

const ScoreRing: React.FC<ScoreRingProps> = ({ score }) => {
  const r = 68;
  const circ = 2 * Math.PI * r;
  const offset = circ - (score / 100) * circ;
  const color = score >= 75 ? '#10b981' : score >= 50 ? '#f59e0b' : '#ef4444';
  const statusBg =
    score >= 75
      ? 'rgba(16,185,129,0.15)'
      : score >= 50
      ? 'rgba(245,158,11,0.15)'
      : 'rgba(239,68,68,0.15)';
  const statusLabel =
    score >= 75 ? '✓ Strong Match' : score >= 50 ? '⚡ Needs Work' : '✗ Low Match';

  return (
    <div className="score-card">
      <div className="score-ring">
        <svg width="160" height="160" viewBox="0 0 160 160" style={{ transform: 'rotate(-90deg)' }}>
          <circle className="score-circle-bg" cx="80" cy="80" r={r} />
          <circle
            className="score-circle-fill"
            cx="80"
            cy="80"
            r={r}
            stroke={color}
            strokeDasharray={circ}
            strokeDashoffset={offset}
          />
        </svg>
        <div className="score-num">
          <span className="big" style={{ color }}>
            {score}
          </span>
          <span className="label">/ 100</span>
        </div>
      </div>
      <span className="score-status" style={{ background: statusBg, color }}>
        {statusLabel}
      </span>
    </div>
  );
};

export default ScoreRing;
