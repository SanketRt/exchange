'use strict';

// GET /api/v1/trades/:symbol  -> recent (mock) trades, oldest first.
// Ported from crypto-exchange-backend/server.js. The symbol is ignored;
// data is simulated.

const generateId = () =>
  Date.now().toString(36) + Math.random().toString(36).slice(2);

const generateMockTrades = () => {
  const trades = [];
  const basePrice = 45000 + Math.random() * 10000; // realistic BTC range

  for (let i = 0; i < 100; i++) {
    const microMove = (Math.random() - 0.5) * 0.002;
    const smallMove = (Math.random() - 0.5) * 0.005;
    const mediumMove = (Math.random() - 0.5) * 0.012;
    const largeMove = Math.random() < 0.1 ? (Math.random() - 0.5) * 0.025 : 0;
    const walkBias = Math.random() < 0.15 ? (Math.random() - 0.5) * 0.008 : 0;
    const spreadNoise = (Math.random() - 0.5) * 0.001;

    const totalVariance =
      microMove + smallMove + mediumMove + largeMove + walkBias + spreadNoise;
    const price = basePrice * (1 + totalVariance);

    const baseQuantity = 0.01 + Math.random() * 0.15;
    const quantityNoise = Math.random() < 0.3 ? Math.random() * 0.5 : 0;
    const quantity = baseQuantity + quantityNoise;

    const side = Math.random() > 0.48 ? 'buy' : 'sell';

    trades.push({
      tradeId: `trade_${generateId()}`,
      price: price.toFixed(2),
      quantity: quantity.toFixed(4),
      side,
      timestamp: new Date(Date.now() - i * Math.random() * 60000).toISOString(),
    });
  }

  return trades.sort((a, b) => new Date(a.timestamp) - new Date(b.timestamp));
};

const json = (statusCode, body) => ({
  statusCode,
  headers: { 'Content-Type': 'application/json', 'Cache-Control': 'no-store' },
  body: JSON.stringify(body),
});

exports.handler = async () => {
  try {
    return json(200, generateMockTrades());
  } catch (error) {
    console.error('Error generating trades:', error);
    return json(500, { error: 'Failed to fetch trades' });
  }
};
