const express = require('express');
const router = express.Router();
const {
  getAllRestaurants,
  getRestaurantById,
  searchRestaurants
} = require('../controllers/restaurantController');

// @route   GET /api/restaurants
router.get('/', getAllRestaurants);

// @route   GET /api/restaurants/search?query=...
router.get('/search', searchRestaurants);

// @route   GET /api/restaurants/:id
router.get('/:id', getRestaurantById);

module.exports = router;
