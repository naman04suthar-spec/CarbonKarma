import { useEffect, useState } from 'react';
import { LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer } from 'recharts';
import './App.css';

function App() {
  const [activeTab, setActiveTab] = useState('home');
  const [score, setScore] = useState(null);
  const [transactions, setTransactions] = useState([]);
  const [history, setHistory] = useState([]);
  const [reward, setReward] = useState(null);
  const [streak, setStreak] = useState(0);
  const [weeklyAverage, setWeeklyAverage] = useState(0);
  const [rewardsList, setRewardsList] = useState([]);

  useEffect(() => {
    fetch('https://carbonkarma-backend.onrender.com/api/score')
      .then(res => res.json())
      .then(data => {
        setScore(data.score);
        setTransactions(data.transactions || []);
        setHistory(data.history || []);
        setReward(data.reward);
        setStreak(data.streak || 0);
        setWeeklyAverage(data.weeklyAverage || 0);
        setRewardsList(data.rewardsList || []);
      })
      .catch(err => console.log("Error fetching data:", err));
  }, []);

  return (
    <div className="app-container">
      <div className="header">
        <h1>🌱 CarbonKarma</h1>
        <p>Your daily carbon footprint tracker</p>
      </div>

      {/* HOME TAB */}
      {activeTab === 'home' && (
        <>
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
            {transactions.length > 0 ? transactions.map((t, i) => (
              <div className="breakdown-item" key={i}>
                <span>{t.name} ({t.category})</span>
                <span className={t.impact > 0 ? "positive" : "negative"}>
                  {t.impact > 0 ? `+${t.impact}` : t.impact}
                </span>
              </div>
            )) : <p style={{ color: '#94a3b8' }}>Loading...</p>}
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
                <p style={{ color: '#94a3b8', fontSize: '14px' }}>{reward ? reward.message : "Loading..."}</p>
              </>
            )}
          </div>
        </>
      )}

      {/* HISTORY TAB */}
      {activeTab === 'history' && (
        <>
          <h2 className="page-title">📈 Your History</h2>
          <div className="history-card" style={{ width: 280 }}>
            <h3>Last 7 Days Trend</h3>
            <ResponsiveContainer width="100%" height={180}>
              <LineChart data={history}>
                <XAxis dataKey="day" stroke="#94a3b8" fontSize={12} />
                <YAxis stroke="#94a3b8" fontSize={12} domain={[0, 100]} />
                <Tooltip contentStyle={{ backgroundColor: '#1e293b', border: 'none', color: '#fff' }} />
                <Line type="monotone" dataKey="score" stroke="#4ade80" strokeWidth={3} dot={{ fill: '#4ade80' }} />
              </LineChart>
            </ResponsiveContainer>
          </div>

          <div className="breakdown">
            <h3>Daily Scores</h3>
            {history.length > 0 ? history.map((h, i) => (
              <div className="breakdown-item" key={i}>
                <span>{h.day}</span>
                <span className={h.score >= 70 ? "positive" : "negative"}>{h.score}</span>
              </div>
            )) : <p style={{ color: '#94a3b8' }}>Loading...</p>}
          </div>
        </>
      )}

      {/* REWARDS TAB */}
      {activeTab === 'rewards' && (
        <>
          <h2 className="page-title">🎁 Rewards</h2>
          {rewardsList.length > 0 ? rewardsList.map((r, i) => (
            <div className={`reward-tier ${r.status === 'locked' ? 'locked' : ''}`} key={i}>
              <div className="reward-tier-info">
                <h4>{r.shop}</h4>
                <p>Requires score {r.min_score}+</p>
              </div>
              <div className={`reward-tier-badge ${r.status === 'unlocked' ? 'unlocked' : 'locked-badge'}`}>
                {r.status === 'unlocked' ? r.discount : '🔒 Locked'}
              </div>
            </div>
          )) : <p style={{ color: '#94a3b8' }}>Loading rewards...</p>}
        </>
      )}

      {/* BOTTOM NAV */}
      <div className="bottom-nav">
        <div className={`nav-item ${activeTab === 'home' ? 'active' : ''}`} onClick={() => setActiveTab('home')}>
          <div className="nav-icon">🏠</div>
          <span>Home</span>
        </div>
        <div className={`nav-item ${activeTab === 'history' ? 'active' : ''}`} onClick={() => setActiveTab('history')}>
          <div className="nav-icon">📈</div>
          <span>History</span>
        </div>
        <div className={`nav-item ${activeTab === 'rewards' ? 'active' : ''}`} onClick={() => setActiveTab('rewards')}>
          <div className="nav-icon">🎁</div>
          <span>Rewards</span>
        </div>
      </div>
    </div>
  );
}

export default App;