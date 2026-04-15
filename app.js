require('dotenv').config();
const express = require('express');
const app = express();

const authRoutes = require('./routes/auth');
const cardRoutes = require('./routes/cards');
const metaRoutes = require('./routes/meta');
const errorHandler = require('./middleware/errorHandler');

app.use(express.json());

// Routes
app.use('/', authRoutes);
app.use('/cards', cardRoutes);
app.use('/', metaRoutes);

// 404 handler
app.use((_req, res) => {
  res.status(404).json({ errorMessage: 'Route not found.' });
});

// Global error handler (must be last)
app.use(errorHandler);

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});

module.exports = app;
