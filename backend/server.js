const express = require('express');
const cors = require('cors');
const app = express();
app.use(cors());
app.use(express.json());

const transactions = [
  { name: "Petrol Pump", category: "Fuel", impact: -15 },
  { name: "Metro Recharge", category: "Public Transport", impact: 10 },
  { name: "Zomato Order", category: "Food Delivery", impact: -5 },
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

function calculateScore(txns) {
  let score = 100;
  txns.forEach(t => score += t.impact);
  return Math.max(0, Math.min(100, score));
}

app.get('/api/score', (req, res) => {
  const score = calculateScore(transactions);
  res.json({ score, transactions, history });
});

app.listen(5000, () => console.log('✅ Backend running on http://localhost:5000'));