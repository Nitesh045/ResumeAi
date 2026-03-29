import React from 'react';

const Header: React.FC = () => (
  <header className="header">
    <div className="logo-area">
      <div className="logo-icon">✦</div>
      <div className="logo-text">
        <h1>Resume<span>AI</span></h1>
        <p>ATS RESUME ANALYZER</p>
      </div>
    </div>
    <div className="badge">v2.0 · Powered by Claude</div>
  </header>
);

export default Header;
