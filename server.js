const express = require('express');
const cors = require('cors');

const app = express();
app.use(cors());
app.use(express.json());

// Helper function to get color based on WinGo rules
function getColor(number) {
  if (number === 0) return ['Red', 'Violet'];
  if (number === 5) return ['Green', 'Violet'];
  if ([1, 3, 7, 9].includes(number)) return ['Green'];
  if ([2, 4, 6, 8].includes(number)) return ['Red'];
  return [];
}

// Generate a single WinGo result
function generateWingoResult(customPeriod = null) {
  const now = new Date();
  
  // Format period ID: YYYYMMDD + Timestamp suffix if not provided
  const dateStr = now.toISOString().slice(0, 10).replace(/-/g, '');
  const period = customPeriod || `${dateStr}1000${Math.floor(Date.now() / 1000) % 100000}`;
  
  const number = Math.floor(Math.random() * 10); // 0 to 9
  const bigSmall = number >= 5 ? 'Big' : 'Small';
  const color = getColor(number);

  return {
    period,
    number,
    bigSmall,
    color,
    timestamp: now.toISOString()
  };
}

// Store recent game history in memory
const gameHistory = [];

// API Route: Get latest result / generate new round
app.get('/api/wingo/latest', (req, res) => {
  const result = generateWingoResult();
  gameHistory.unshift(result);
  
  // Keep last 50 results
  if (gameHistory.length > 50) gameHistory.pop();

  res.json({
    status: 'success',
    data: result
  });
});

// API Route: Get historical results
app.get('/api/wingo/history', (req, res) => {
  res.json({
    status: 'success',
    count: gameHistory.length,
    data: gameHistory
  });
});

// Start Server
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`WinGo API running on port ${PORT}`);
});