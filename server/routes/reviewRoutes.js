const express = require('express');
const router = express.Router();
const { createReview, getReviewsByRestaurant } = require('../controllers/reviewController');
const protect = require('../middleware/authMiddleware');

// @route   POST /api/reviews
// @desc    Add a review (auth required)
router.post('/', protect, createReview);

// @route   GET /api/reviews/restaurant/:id
// @desc    Get reviews for a specific restaurant
router.get('/restaurant/:id', getReviewsByRestaurant);

module.exports = router;
