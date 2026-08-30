const express = require('express');
const cors = require('cors');
const app = express();
app.use(cors());
app.use(express.json());

const transactions = [
  { name: "Indian Oil Petrol Pump", category: "Fuel", impact: -15 },
  { name: "Delhi Metro Card Recharge", category: "Public Transport", impact: 10 },
  { name: "Zomato Order", category: "Food Delivery", impact: -5 },
  { name: "BluSmart EV Cab", category: "Electric Vehicle", impact: 12 },
  { name: "BSES Electricity Bill", category: "Electricity", impact: -8 },
  { name: "Local Vegetable Market", category: "Local Shopping", impact: 5 },
];

const history = [
  { day: "Mon", score: 72 },
  { day: "Tue", score: 68 },
  { day: "Wed", score: 80 },
  { day: "Thu", score: 75 },
  { day: "Fri", score: 85 },
  { day: "Sat", score: 60 },
  { day: "Sun", score: 90 },
];

const rewardTiers = [
  { shop: "Metro Recharge", discount: "₹20 cashback", min_score: 50 },
  { shop: "Green Juice Corner", discount: "10% off", min_score: 70 },
  { shop: "EV Charging Station", discount: "15% off", min_score: 85 },
  { shop: "Organic Food Store", discount: "20% off", min_score: 95 },
];

function calculateScore(txns) {
  let score = 100;
  txns.forEach(t => score += t.impact);
  return Math.max(0, Math.min(100, score));
}

function getReward(score) {
  const unlocked = rewardTiers.filter(r => score >= r.min_score);
  if (unlocked.length > 0) {
    const best = unlocked[unlocked.length - 1];
    return { unlocked: true, shop: best.shop, discount: best.discount };
  }
  return { unlocked: false, message: "Score 50+ karo reward unlock karne ke liye!" };
}

function calculateStreak(hist) {
  let streak = 0;
  for (let i = hist.length - 1; i >= 0; i--) {
    if (hist[i].score >= 70) streak++;
    else break;
  }
  return streak;
}

function calculateWeeklyAverage(hist) {
  const total = hist.reduce((sum, h) => sum + h.score, 0);
  return Math.round(total / hist.length);
}

app.get('/api/score', (req, res) => {
  const score = calculateScore(transactions);
  const reward = getReward(score);
  const streak = calculateStreak(history);
  const weeklyAverage = calculateWeeklyAverage(history);

  const rewardsWithStatus = rewardTiers.map(r => ({
    ...r,
    status: score >= r.min_score ? "unlocked" : "locked"
  }));

  res.json({ score, transactions, history, reward, streak, weeklyAverage, rewardsList: rewardsWithStatus });
});

app.listen(5000, () => console.log('✅ Backend running on http://localhost:5000'));