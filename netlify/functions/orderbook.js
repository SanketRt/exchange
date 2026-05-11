'use strict';

// GET /api/v1/orderbook/:symbol  -> { bids, asks } as [price, quantity] tuples.
// Ported from crypto-exchange-backend/server.js. The symbol is ignored;
// data is simulated.

const generateMockOrderBook = () => {
  const midPrice = 45000 + Math.random() * 10000; // realistic BTC range
  const bids = [];
  const asks = [];

  for (let i = 0; i < 25; i++) {
    const baseGap = 5 + i * 2;
    const gapNoise = (Math.random() - 0.5) * 3;
    const priceGap = baseGap + gapNoise;
    const price = midPrice - priceGap * (i + 1);

    const baseQuantity = 0.01 + Math.random() * 0.3;
    const quantityNoise = Math.random() < 0.2 ? Math.random() * 1.5 : 0;

    bids.push([price.toFixed(2), (baseQuantity + quantityNoise).toFixed(4)]);
  }

  for (let i = 0; i < 25; i++) {
    const baseGap = 5 + i * 2;
    const gapNoise = (Math.random() - 0.5) * 3;
    const priceGap = baseGap + gapNoise;
    const price = midPrice + priceGap * (i + 1);

    const baseQuantity = 0.01 + Math.random() * 0.3;
    const quantityNoise = Math.random() < 0.2 ? Math.random() * 1.5 : 0;

    asks.push([price.toFixed(2), (baseQuantity + quantityNoise).toFixed(4)]);
  }

  return { bids, asks };
};

const json = (statusCode, body) => ({
  statusCode,
  headers: { 'Content-Type': 'application/json', 'Cache-Control': 'no-store' },
  body: JSON.stringify(body),
});

exports.handler = async () => {
  try {
    return json(200, generateMockOrderBook());
  } catch (error) {
    console.error('Error generating order book:', error);
    return json(500, { error: 'Failed to fetch order book' });
  }
};
