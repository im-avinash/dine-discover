const express = require('express');
const router = express.Router();
const protect = require('../middleware/authMiddleware');
const {
  addFavorite,
  removeFavorite,
  getFavorites
} = require('../controllers/favoriteController');

// @route   POST /api/favorites
router.post('/', protect, addFavorite);

// @route   DELETE /api/favorites
router.delete('/', protect, removeFavorite);

// @route   GET /api/favorites
router.get('/', protect, getFavorites);

module.exports = router;
