const express = require('express');
const { Pool } = require('pg');

const app = express();
app.use(express.json());
app.use(express.static('public'));

// Database connection string from environment variables
const pool = new Pool({
  connectionString: process.env.DATABASE_URL || 'postgres://user:password@localhost:5432/ecommerce'
});

// 1. Healthcheck endpoint (REQUIRED for Kubernetes / AWS Load Balancers)
app.get('/health', async (req, res) => {
  res.status(200).json({ status: 'UP', timestamp: new Date() });
});

// 2. Functional Endpoint: Fetch Products
app.get('/api/products', async (req, res) => {
  try {
    const { rows } = await pool.query('SELECT * FROM products');
    res.json(rows);
  } catch (err) {
    res.status(500).json({ error: 'Database query failed' });
  }
});

// 3. Functional Endpoint: Create Order
app.get('/api/order', async (req, res) => {
  res.json({ message: 'Order placed successfully!', orderId: Math.floor(Math.random() * 1000) });
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`E-Commerce API running on port ${PORT}`);
});