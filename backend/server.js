// backend/server.js
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const cron = require('node-cron');
require('dotenv').config();

const authRoutes = require('./routes/auth');
const storyRoutes = require('./routes/stories');
const scrapeStories = require('./scraper');

const app = express();

app.use(cors());
app.use(express.json());

// MongoDB Cloud Connect
mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log('MongoDB Connected'))
  .catch(err => console.log(err));

// Routes
app.use('/api/auth', authRoutes);
app.use('/api/stories', storyRoutes);

// Scraper trigger route
app.get('/api/scrape', async (req, res) => {
  try {
    await scrapeStories();
    res.json({ message: 'Scraping done!' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Auto scrape on server start
scrapeStories();

// Cron job - every 1 hour
cron.schedule('0 * * * *', () => {
  console.log('Auto scraping...');
  scrapeStories();
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));