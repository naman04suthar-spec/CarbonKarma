import { useEffect, useState } from 'react';
import { LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer } from 'recharts';
import './App.css';

function App() {
  const [score, setScore] = useState(null);
  const [transactions, setTransactions] = useState([]);
  const [reward, setReward] = useState(null);
  const [streak, setStreak] = useState(0);
  const [weeklyAverage, setWeeklyAverage] = useState(0);
  const [history, setHistory] = useState([]);

  useEffect(() => {
    fetch('https://carbonkarma-backend.onrender.com/api/score')
      .then(res => res.json())
      .then(data => {
        setScore(data.score);
        setTransactions(data.transactions);
        setHistory(data.history);
        setReward(data.reward);
        setStreak(data.streak);
        setWeeklyAverage(data.weeklyAverage);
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

      <div className="stats-row">
  <div className="stat-box">
    <h2>{streak}🔥</h2>
    <p>Day Streak</p>
  </div>
  <div className="stat-box">
    <h2>{weeklyAverage}</h2>
    <p>Weekly Avg</p>
  </div>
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

      <div className="history-card">
        <h3>Last 7 Days Trend</h3>
        <ResponsiveContainer width="100%" height={150}>
          <LineChart data={history}>
            <XAxis dataKey="day" stroke="#94a3b8" fontSize={12} />
            <YAxis stroke="#94a3b8" fontSize={12} domain={[0, 100]} />
            <Tooltip contentStyle={{ backgroundColor: '#1e293b', border: 'none', color: '#fff' }} />
            <Line type="monotone" dataKey="score" stroke="#4ade80" strokeWidth={3} dot={{ fill: '#4ade80' }} />
          </LineChart>
        </ResponsiveContainer>
      </div>

      <div className="reward-card">
  {reward && reward.unlocked ? (
    <>
      <h3>🎁 Reward Unlocked</h3>
      <div className="reward-badge">{reward.discount} at {reward.shop}</div>
    </>
  ) : (
    <>
      <h3>🔒 Keep Going</h3>
      <p style={{ color: '#94a3b8', fontSize: '14px' }}>{reward && reward.message}</p>
    </>
  )}
</div>
    </div>
  );
}

export default App;