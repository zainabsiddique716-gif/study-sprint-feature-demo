const express = require('express');

const app = express();

app.get('/api/health', (req, res) => {
  res.json({
    status: 'ok',
    uptimeSeconds: process.uptime(),
  });
});

module.exports = app;
