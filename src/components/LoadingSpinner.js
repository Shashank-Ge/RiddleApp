import React from 'react';
import './LoadingSpinner.css';

const LoadingSpinner = () => {
  return (
    <div className="loading-container">
      <div className="spinner-wrapper">
        <div className="spinner">
          <div className="spinner-inner"></div>
        </div>
        <div className="loading-text">
          <h3>Loading your riddle...</h3>
          <p>Preparing a brain teaser just for you!</p>
        </div>
      </div>
    </div>
  );
};

export default LoadingSpinner;