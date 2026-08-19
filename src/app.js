const express = require('express');
const formatUptime = require('./formatUptime');

const app = express();

app.get('/api/health', (req, res) => {
  const uptimeSeconds = process.uptime();
  res.json({
    status: 'ok',
    uptimeSeconds,
    uptimeHuman: formatUptime(uptimeSeconds),
  });
});

module.exports = app;
