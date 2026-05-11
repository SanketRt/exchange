'use strict';

// POST /api/v1/order  -> echoes back a "filled" mock order.
// Ported from crypto-exchange-backend/server.js.

const generateId = () =>
  Date.now().toString(36) + Math.random().toString(36).slice(2);

const json = (statusCode, body) => ({
  statusCode,
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify(body),
});

exports.handler = async (event) => {
  if (event.httpMethod !== 'POST') {
    return json(405, { error: 'Method not allowed' });
  }

  let payload;
  try {
    payload = JSON.parse(event.body || '{}');
  } catch (error) {
    return json(400, { error: 'Invalid JSON body' });
  }

  try {
    const { baseAsset, quoteAsset, price, quantity, side, type } = payload;

    if (!price || !quantity || !side) {
      return json(400, { error: 'Missing required fields: price, quantity, side' });
    }

    const order = {
      orderId: `order_${generateId()}`,
      baseAsset: baseAsset || 'BTC',
      quoteAsset: quoteAsset || 'USD',
      price: parseFloat(price),
      quantity: parseFloat(quantity),
      side,
      type: type || 'limit',
      status: 'filled',
      timestamp: new Date().toISOString(),
      total: (parseFloat(price) * parseFloat(quantity)).toFixed(2),
    };

    return json(200, order);
  } catch (error) {
    console.error('Error placing order:', error);
    return json(500, { error: 'Failed to place order' });
  }
};
