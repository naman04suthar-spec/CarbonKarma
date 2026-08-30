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

function calculateScore(txns) {
  let score = 100;
  txns.forEach(t => score += t.impact);
  return Math.max(0, Math.min(100, score));
}

app.get('/api/score', (req, res) => {
  const score = calculateScore(transactions);
  res.json({ score, transactions });
});

app.listen(5000, () => console.log('✅ Backend running on http://localhost:5000'));
