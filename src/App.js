import { useState } from 'react';
import './App.css';

function App() {
  const [randomNumber, setRandomNumber] = useState(null);

  const generateRandomNumber = () => {
    const newNumber = Math.floor(Math.random() * 100) + 1;
    setRandomNumber(newNumber);
  };

  return (
    <div className="App">
      <div className="container">
        <h1>Random Number Generator</h1>
        
        <div className="number-display">
          {randomNumber === null ? (
            <p className="placeholder">No number generated yet</p>
          ) : (
            <p className="generated-number">{randomNumber}</p>
          )}
        </div>
        
        <button className="generate-btn" onClick={generateRandomNumber}>
          Generate Random Number
        </button>
        
        <p className="range-info">Range: 1 - 100</p>
      </div>
    </div>
  );
}

export default App;
