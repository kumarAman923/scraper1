// backend/controllers/storyController.js
const Story = require('../models/Story');

// GET all stories - sorted by points desc
exports.getAllStories = async (req, res) => {
  try {
    const page  = parseInt(req.query.page)  || 1;
    const limit = parseInt(req.query.limit) || 1000;
    const skip  = (page - 1) * limit;

    const stories = await Story.find()
      .sort({ points: -1 })
      .skip(skip)
      .limit(limit);

    const total = await Story.countDocuments();
    res.json({ stories, total, page, pages: Math.ceil(total / limit) });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// GET single story
exports.getStory = async (req, res) => {
  try {
    const story = await Story.findById(req.params.id);
    if (!story) return res.status(404).json({ error: 'Not found' });
    res.json(story);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// Toggle bookmark
exports.toggleBookmark = async (req, res) => {
  try {
    const story = await Story.findById(req.params.id);
    if (!story) return res.status(404).json({ error: 'Not found' });

    const userId = req.user.id;
    const idx = story.bookmarkedBy.indexOf(userId);

    if (idx === -1) {
      story.bookmarkedBy.push(userId);
    } else {
      story.bookmarkedBy.splice(idx, 1);
    }

    await story.save();
    res.json({ bookmarked: idx === -1, story });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// GET bookmarked stories for logged-in user
exports.getBookmarks = async (req, res) => {
  try {
    const stories = await Story.find({ bookmarkedBy: req.user.id });
    res.json(stories);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};