const express = require('express');
const cors = require('cors');
require('dotenv').config();

const warehouses = require('./routes/warehouses');
const stocks = require('./routes/stocks');
const movements = require('./routes/movements');
const dashboard = require('./routes/dashboard');

const app = express();
app.use(cors());
app.use(express.json());

app.get('/', (_, res) => res.json({ status: 'Smart Warehouse API running' }));
app.use('/api/warehouses', warehouses);
app.use('/api/stocks', stocks);
app.use('/api/movements', movements);
app.use('/api/dashboard', dashboard);

app.use((err, _req, res, _next) => {
  console.error(err);
  res.status(500).json({ error: err.message || 'Server error' });
});

const PORT = process.env.PORT || 4000;
app.listen(PORT, () => console.log(`API on http://localhost:${PORT}`));
