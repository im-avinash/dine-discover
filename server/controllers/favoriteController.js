const Favorite = require('../models/Favorite');

// Add favorite
exports.addFavorite = async (req, res) => {
  try {
    const { restaurantId } = req.body;

    // Check if already added
    const existing = await Favorite.findOne({
      userId: req.user.id,
      restaurantId
    });

    if (existing) {
      return res.status(400).json({ message: 'Already in favorites' });
    }

    const favorite = await Favorite.create({
      userId: req.user.id,
      restaurantId
    });

    res.status(201).json(favorite);
  } catch (err) {
    res.status(500).json({ message: 'Failed to add favorite' });
  }
};

// Remove favorite
exports.removeFavorite = async (req, res) => {
  try {
    const { restaurantId } = req.body;

    const result = await Favorite.findOneAndDelete({
      userId: req.user.id,
      restaurantId
    });

    if (!result) {
      return res.status(404).json({ message: 'Favorite not found' });
    }

    res.json({ message: 'Favorite removed' });
  } catch (err) {
    res.status(500).json({ message: 'Failed to remove favorite' });
  }
};

// Get user's favorites
exports.getFavorites = async (req, res) => {
  try {
    const favorites = await Favorite.find({ userId: req.user.id }).populate('restaurantId');
    res.json(favorites);
  } catch (err) {
    res.status(500).json({ message: 'Failed to fetch favorites' });
  }
};
