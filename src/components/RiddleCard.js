import React from 'react';
import './RiddleCard.css';

const RiddleCard = ({ riddle, showAnswer, onNewRiddle, onToggleAnswer }) => {
  if (!riddle) {
    return (
      <div className="riddle-card">
        <div className="riddle-content">
          <h2>Welcome!</h2>
          <p>Click "Get New Riddle" to start your brain challenge!</p>
        </div>
        <div className="button-group">
          <button className="btn btn-primary" onClick={onNewRiddle}>
            Get New Riddle
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="riddle-card">
      <div className="riddle-content">
        <div className="riddle-header">
          <span className="riddle-icon">🤔</span>
          <h2>Riddle</h2>
        </div>
        <p className="riddle-text">{riddle.riddle}</p>
      </div>

      {showAnswer && (
        <div className="answer-section">
          <div className="answer-header">
            <span className="answer-icon">💡</span>
            <h3>Answer</h3>
          </div>
          <p className="answer-text">{riddle.answer}</p>
        </div>
      )}

      <div className="button-group">
        <button className="btn btn-primary" onClick={onNewRiddle}>
          <span className="btn-icon">🔄</span>
          New Riddle
        </button>
        <button 
          className="btn btn-secondary" 
          onClick={onToggleAnswer}
        >
          <span className="btn-icon">{showAnswer ? '🙈' : '👁️'}</span>
          {showAnswer ? 'Hide Answer' : 'Show Answer'}
        </button>
      </div>
    </div>
  );
};

export default RiddleCard;