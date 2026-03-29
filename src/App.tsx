import React, { useState } from 'react';
import Header from './components/Header';
import UploadZone from './components/UploadZone';
import ResultSection from './components/ResultSection';
import { useAnalyze } from './hooks/useAnalyze';

const App: React.FC = () => {
  const [resumeText, setResumeText] = useState('');
  const [jobDesc, setJobDesc] = useState('');
  const { analyze, result, status, error, loadingMsg } = useAnalyze();

  const loading = status === 'loading';

  const handleAnalyze = () => {
    analyze(resumeText, jobDesc);
  };

  return (
    <>
      <div className="grid-bg" />
      <div className="orb orb1" />
      <div className="orb orb2" />

      <div className="app-wrap">
        <Header />

        <div className="input-grid">
          <div className="card">
            <UploadZone onTextExtracted={setResumeText} />
          </div>
          <div className="card">
            <div className="card-title">Job Description</div>
            <textarea
              placeholder={
                'Paste the full job description here…\n\nInclude requirements, responsibilities, and skills.'
              }
              value={jobDesc}
              onChange={(e) => setJobDesc(e.target.value)}
              style={{ minHeight: 220 }}
            />
          </div>
        </div>

        <button
          className="analyze-btn"
          onClick={handleAnalyze}
          disabled={loading}
        >
          <span className="btn-shine" />
          {loading ? loadingMsg : '✦  Analyze Resume'}
        </button>

        {loading && (
          <div className="loading-bar">
            <div className="loading-bar-inner" />
          </div>
        )}

        {error && <div className="error-box">⚠ {error}</div>}

        {result && <ResultSection data={result} />}
      </div>
    </>
  );
};

export default App;
