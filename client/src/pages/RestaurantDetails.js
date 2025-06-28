import { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import axios from '../services/api';

const RestaurantDetails = () => {
  const { id } = useParams();
  const [restaurant, setRestaurant] = useState(null);
  const [message, setMessage] = useState('');

  useEffect(() => {
    axios.get(`/restaurants/${id}`).then(res => setRestaurant(res.data));
  }, [id]);

  const addToFavorites = async () => {
    try {
      await axios.post(`/users/favorites/${id}`);
      setMessage('Added to favorites!');
    } catch {
      setMessage('Failed to add to favorites.');
    }
  };

  if (!restaurant) return <p className="p-4">Loading...</p>;

  return (
    <div className="p-4 max-w-2xl mx-auto">
      <h2 className="text-2xl font-bold mb-2">{restaurant.name}</h2>
      <p className="text-gray-600 mb-2">Cuisine: {restaurant.cuisine}</p>
      <p className="mb-4">{restaurant.description}</p>
      <button
        onClick={addToFavorites}
        className="bg-yellow-500 text-white px-4 py-2 rounded hover:bg-yellow-600"
      >
        Add to Favorites
      </button>
      {message && <p className="mt-2 text-green-600">{message}</p>}
    </div>
  );
};

export default RestaurantDetails;
