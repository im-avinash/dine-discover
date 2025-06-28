import { useEffect, useState } from 'react';
import axios from '../services/api';
import RestaurantCard from '../components/RestaurantCard';

const Home = () => {
  const [restaurants, setRestaurants] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');


  useEffect(() => {
    axios.get('/restaurants').then(res => {
      setRestaurants(res.data);
    });
  }, []);

  // Filter restaurants based on search term
  const filteredRestaurants = restaurants.filter(r =>
    r.name.toLowerCase().includes(searchTerm.toLowerCase())
  );
  return (
    <div className="p-4">
      <h1 className="text-2xl font-bold mb-4">Discover Restaurants</h1>
      {/* Search bar */}
      <div className="mb-4">
        <input
          type="text"
          placeholder="Search restaurants..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="w-full p-2 border border-gray-300 rounded"
        />
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
        {filteredRestaurants.map(r => <RestaurantCard key={r._id} restaurant={r} />)}
      </div>
    </div>
  );
};

export default Home;
