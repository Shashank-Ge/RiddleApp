import React, { useState, useEffect } from 'react';
import './App.css';
import RiddleCard from './components/RiddleCard';
import Header from './components/Header';
import LoadingSpinner from './components/LoadingSpinner';

function App() {
  const [riddle, setRiddle] = useState(null);
  const [loading, setLoading] = useState(false);
  const [showAnswer, setShowAnswer] = useState(false);
  const [error, setError] = useState(null);

  const fetchRiddle = async () => {
    setLoading(true);
    setError(null);
    setShowAnswer(false);
    
    try {
      const response = await fetch('https://riddles-api-eight.vercel.app/funny');
      if (!response.ok) {
        throw new Error('Failed to fetch riddle');
      }
      const data = await response.json();
      setRiddle(data);
    } catch (err) {
      setError('Failed to load riddle. Please try again.');
      console.error('Error fetching riddle:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchRiddle();
  }, []);

  const handleNewRiddle = () => {
    fetchRiddle();
  };

  const toggleAnswer = () => {
    setShowAnswer(!showAnswer);
  };

  return (
    <div className="App">
      <Header />
      <main className="main-content">
        {loading ? (
          <LoadingSpinner />
        ) : error ? (
          <div className="error-container">
            <div className="error-message">
              <h3>Oops! Something went wrong</h3>
              <p>{error}</p>
              <button className="btn btn-primary" onClick={handleNewRiddle}>
                Try Again
              </button>
            </div>
          </div>
        ) : (
          <RiddleCard
            riddle={riddle}
            showAnswer={showAnswer}
            onNewRiddle={handleNewRiddle}
            onToggleAnswer={toggleAnswer}
          />
        )}
      </main>
      <footer className="footer">
        <p>
          Powered by{' '}
          <a
            href="https://riddles-api-eight.vercel.app/funny"
            target="_blank"
            rel="noopener noreferrer"
          >
            Riddles API
          </a>
        </p>
      </footer>
    </div>
  );
}

export default App;