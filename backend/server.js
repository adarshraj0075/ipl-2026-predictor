const express = require('express');
const cors = require('cors');
require('dotenv').config();
const apiRoutes = require('./routes/api');

const app = express();
const PORT = process.env.PORT || 4000;

// Allow all origins - safe for a public read-only prediction API
app.use(cors());
app.use(express.json());

app.use('/api', apiRoutes);

// Health check endpoint for Render uptime monitoring
app.get('/health', (req, res) => res.json({ status: 'ok', timestamp: new Date().toISOString() }));

app.listen(PORT, () => {
  console.log(`Backend server running on http://localhost:${PORT}`);
});
