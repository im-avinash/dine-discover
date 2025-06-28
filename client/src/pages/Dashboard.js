import { useContext, useEffect, useState } from 'react';
import axios from '../services/api';
import { AuthContext } from '../context/authContext';

const Dashboard = () => {
  const { token } = useContext(AuthContext);
  const [favorites, setFavorites] = useState([]);

  useEffect(() => {
    if (token) {
      axios.get('/users/favorites')
        .then(res => setFavorites(res.data))
        .catch(err => console.error(err));
    }
  }, [token]);

  return (
    <div className="p-4">
      <h2 className="text-2xl font-bold mb-4">My Favorite Restaurants</h2>
      {favorites.length === 0 ? (
        <p className="text-gray-600">You have no favorite restaurants yet.</p>
      ) : (
        <ul className="space-y-2">
          {favorites.map(r => (
            <li key={r._id} className="border p-2 rounded shadow">
              {r.name} - {r.cuisine}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};

export default Dashboard;
