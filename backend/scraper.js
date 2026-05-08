// backend/scraper.js
const axios = require('axios');
const cheerio = require('cheerio');
const Story = require('./models/Story');

const scrapeStories = async () => {
  try {
    const { data } = await axios.get('https://news.ycombinator.com');
    const $ = cheerio.load(data);
    const stories = [];

    $('.athing').each((i, el) => {
      if (i >= 1000) return false; // Top 100 only

      const id = $(el).attr('id');
      const title = $(el).find('.titleline > a').text();
      const url = $(el).find('.titleline > a').attr('href');

      const subtext = $(`#${id}`).next().find('.subtext');
      const points = parseInt(subtext.find('.score').text()) || 0;
      const author = subtext.find('.hnuser').text();
      const postedAt = subtext.find('.age').attr('title') || subtext.find('.age a').text();

      stories.push({ title, url, points, author, postedAt });
    });

    // Save to MongoDB (upsert by title)
    for (const story of stories) {
      await Story.findOneAndUpdate(
        { title: story.title },
        story,
        { upsert: true, new: true }
      );
    }

    console.log('Scraped & saved:', stories.length, 'stories');
  } catch (err) {
    console.error('Scraper error:', err.message);
  }
};

module.exports = scrapeStories;