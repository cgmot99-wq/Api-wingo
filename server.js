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

// Generate WinGo result format
function generateWingoResult() {
  const now = new Date();
  const dateStr = now.toISOString().slice(0, 10).replace(/-/g, '');
  const period = `${dateStr}1000${Math.floor(Date.now() / 1000) % 100000}`;
  const number = Math.floor(Math.random() * 10);

  return {
    period: period,
    number: number,
    bigSmall: number >= 5 ? 'Big' : 'Small',
    color: getColor(number),
    time: now.toISOString()
  };
}

// Root Route
app.get('/', (req, res) => {
  res.json({
    status: 200,
    message: 'AKWIN WinGo API Active',
    endpoints: {
      latest: '/api/wingo/latest',
      history: '/api/wingo/history'
    }
  });
});

// Latest Result Endpoint
app.get('/api/wingo/latest', (req, res) => {
  res.json({
    code: 0,
    msg: 'success',
    data: generateWingoResult()
  });
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});