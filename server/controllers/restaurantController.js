const Restaurant = require('../models/Restaurant');

// Get all restaurants
exports.getAllRestaurants = async (req, res) => {
  try {
    const restaurants = await Restaurant.find();
    res.json(restaurants);
  } catch (err) {
    res.status(500).json({ message: 'Failed to fetch restaurants' });
  }
};

// Get restaurant by ID
exports.getRestaurantById = async (req, res) => {
  try {
    const restaurant = await Restaurant.findById(req.params.id);
    if (!restaurant) return res.status(404).json({ message: 'Restaurant not found' });
    res.json(restaurant);
  } catch (err) {
    res.status(500).json({ message: 'Failed to fetch restaurant' });
  }
};

// Search restaurants by name, cuisine, or location
exports.searchRestaurants = async (req, res) => {
  const query = req.query.query;
  try {
    const results = await Restaurant.find({
      $or: [
        { name: new RegExp(query, 'i') },
        { cuisine: new RegExp(query, 'i') },
        { location: new RegExp(query, 'i') }
      ]
    });
    res.json(results);
  } catch (err) {
    res.status(500).json({ message: 'Search failed' });
  }
};
