import React, { useState } from 'react';
import type { AnalyzeResponse } from '../types';
import ScoreRing from './ScoreRing';

interface ResultSectionProps {
  data: AnalyzeResponse;
}

const ResultSection: React.FC<ResultSectionProps> = ({ data }) => {
  const [copied, setCopied] = useState(false);

  const progressColor =
    data.atsScore >= 75 ? '#10b981' : data.atsScore >= 50 ? '#f59e0b' : '#ef4444';

  const handleCopy = () => {
    navigator.clipboard.writeText(data.improvedSummary ?? '');
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div>
      <div className="section-divider">
        <span>Analysis Results</span>
      </div>

      <div className="results-grid">
        {/* Score Card */}
        <div className="card fade-in" style={{ display: 'flex', flexDirection: 'column', gap: 24 }}>
          <div className="card-title">ATS Score</div>
          <ScoreRing score={data.atsScore} />
          <div className="progress-row">
            <div className="progress-label">
              <span>Match Rate</span>
              <span>{data.atsScore}%</span>
            </div>
            <div className="progress-track">
              <div
                className="progress-fill"
                style={{
                  width: `${data.atsScore}%`,
                  background: `linear-gradient(90deg, ${progressColor}, ${progressColor}aa)`,
                }}
              />
            </div>
          </div>
        </div>

        {/* Keywords + Suggestions */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
          <div className="card fade-in fade-in-delay-1">
            <div className="card-title">Missing Keywords</div>
            <div className="keyword-tags">
              {data.missingKeywords?.length > 0 ? (
                data.missingKeywords.map((kw, i) => (
                  <span key={i} className="keyword-tag">
                    {kw}
                  </span>
                ))
              ) : (
                <span style={{ color: 'var(--green)', fontSize: 13, fontFamily: 'DM Mono, monospace' }}>
                  ✓ No critical keywords missing
                </span>
              )}
            </div>
          </div>

          <div className="card fade-in fade-in-delay-2">
            <div className="card-title">Improvement Suggestions</div>
            <ul className="suggestions-list">
              {data.suggestions?.map((s, i) => (
                <li key={i} className="suggestion-item">
                  <div className="suggestion-dot" />
                  <span>{s}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      {/* Improved Summary */}
      <div className="card fade-in fade-in-delay-3" style={{ marginTop: 20 }}>
        <div className="card-title" style={{ justifyContent: 'space-between' }}>
          Improved Professional Summary
          <button className="copy-btn" onClick={handleCopy}>
            {copied ? '✓ Copied' : 'Copy'}
          </button>
        </div>
        <div className="summary-text">{data.improvedSummary}</div>
      </div>
    </div>
  );
};

export default ResultSection;
