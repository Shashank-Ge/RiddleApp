import React from 'react';
import './Header.css';

const Header = () => {
  return (
    <header className="header">
      <div className="header-content">
        <div className="logo">
          <span className="emoji">🧩</span>
          <h1>Riddle Master</h1>
        </div>
        <p className="tagline">Challenge your mind with fun riddles!</p>
      </div>
      <div className="header-decoration">
        <div className="floating-emoji">🤔</div>
        <div className="floating-emoji">💡</div>
        <div className="floating-emoji">🎯</div>
      </div>
    </header>
  );
};

export default Header;