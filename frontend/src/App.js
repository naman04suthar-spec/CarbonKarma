import { useEffect, useState } from 'react';
import './App.css';

function App() {
  const [score, setScore] = useState(null);
  const [transactions, setTransactions] = useState([]);

  useEffect(() => {
    fetch('https://carbonkarma-backend.onrender.com/api/score')
      .then(res => res.json())
      .then(data => {
        setScore(data.score);
        setTransactions(data.transactions);
      })
      .catch(err => console.log("Error fetching data:", err));
  }, []);

  return (
    <div className="app-container">
      <div className="header">
        <h1>🌱 CarbonKarma</h1>
        <p>Your daily carbon footprint tracker</p>
      </div>

      <div className="score-card">
        <div className="score-circle">
          <h2>{score !== null ? score : "..."}</h2>
        </div>
        <p className="score-label">Today's Karma Score</p>
      </div>

      <div className="breakdown">
        <h3>Today's Breakdown</h3>
        {transactions.map((t, i) => (
          <div className="breakdown-item" key={i}>
            <span>{t.name} ({t.category})</span>
            <span className={t.impact > 0 ? "positive" : "negative"}>
              {t.impact > 0 ? `+${t.impact}` : t.impact}
            </span>
          </div>
        ))}
      </div>

      <div className="reward-card">
        <h3>🎁 Reward Unlocked</h3>
        <div className="reward-badge">10% off at Green Juice Corner</div>
      </div>
    </div>
  );
}

export default App;