import { Link } from 'react-router-dom';

const RestaurantCard = ({ restaurant }) => (
  <div className="border p-4 rounded-lg shadow hover:shadow-lg transition">
    <h2 className="text-xl font-semibold">{restaurant.name}</h2>
    <p className="text-gray-600">{restaurant.cuisine}</p>
    <Link to={`/restaurant/${restaurant._id}`} className="text-blue-500 mt-2 block">View Details</Link>
  </div>
);

export default RestaurantCard;
