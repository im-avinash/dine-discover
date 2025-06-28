const Review = require('../models/Review');

// Create a new review
exports.createReview = async (req, res) => {
  try {
    const { restaurantId, rating, comment } = req.body;
    const review = await Review.create({
      userId: req.user.id,
      restaurantId,
      rating,
      comment
    });
    res.status(201).json(review);
  } catch (err) {
    res.status(500).json({ message: 'Failed to post review' });
  }
};

// Get reviews for a specific restaurant
exports.getReviewsByRestaurant = async (req, res) => {
  try {
    const reviews = await Review.find({ restaurantId: req.params.id }).populate('userId', 'name');
    res.json(reviews);
  } catch (err) {
    res.status(500).json({ message: 'Failed to fetch reviews' });
  }
};
