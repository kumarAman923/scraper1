// backend/routes/stories.js
const router = require('express').Router();
const auth = require('../middleware/auth');
const {
  getAllStories,
  getStory,
  toggleBookmark,
  getBookmarks,
} = require('../controllers/storyController');

router.get('/', getAllStories);
router.get('/bookmarks', auth, getBookmarks);
router.get('/:id', getStory);
router.post('/:id/bookmark', auth, toggleBookmark);

module.exports = router;