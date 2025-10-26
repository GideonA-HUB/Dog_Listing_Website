import React from 'react';
import { Link } from 'react-router-dom';
import useStore from '../store/useStore';

const DogCard = ({ dog }) => {
    const { addFavorite, removeFavorite, favorites, likeDog } = useStore();
    const isFav = favorites.find((d) => d.id === dog.id);

    const toggleFav = (e) => {
        e.preventDefault();
        e.stopPropagation();
        if (isFav) removeFavorite(dog.id);
        else addFavorite(dog);
    };

    const handleLike = (e) => {
        e.preventDefault();
        e.stopPropagation();
        likeDog(dog.id);
    };

    return (
        <Link to={`/dogs/${dog.id}`} className="block">
            <div className="border rounded-lg p-4 shadow-md hover:shadow-lg transition-shadow cursor-pointer">
                <img 
                    src={dog.photo_url || dog.photo} 
                    alt={dog.name} 
                    className="w-full h-48 object-cover rounded-t-lg" 
                />
                <div className="flex justify-between items-start mt-2">
                    <div>
                        <h2 className="text-xl font-bold">{dog.name}</h2>
                        <p className="text-gray-600">{dog.breed}</p>
                    </div>
                    <button 
                        onClick={toggleFav} 
                        className={`text-sm px-3 py-1 rounded transition-colors ${
                            isFav ? 'bg-yellow-400 hover:bg-yellow-500' : 'bg-gray-200 hover:bg-gray-300'
                        }`}
                    >
                        {isFav ? '❤️' : '🤍'}
                    </button>
                </div>
                <p className="text-gray-800 mt-2">Age: {dog.age} years</p>
                <p className="text-gray-800">Price: ${dog.price}</p>
                <p className="text-gray-800">Location: {dog.location}</p>
                <p className="mt-2 text-sm text-gray-700 line-clamp-2">{dog.description}</p>
                <div className="mt-4 flex gap-2">
                    <button 
                        className={`flex-1 ${
                            dog.is_available 
                                ? 'bg-green-500 text-white hover:bg-green-600' 
                                : 'bg-gray-300 text-gray-700'
                        } py-2 rounded transition-colors`}
                        onClick={(e) => {
                            e.preventDefault();
                            e.stopPropagation();
                        }}
                    >
                        {dog.is_available ? 'Buy Now' : 'Not Available'}
                    </button>
                    <button 
                        onClick={handleLike}
                        className="bg-blue-500 text-white py-2 px-3 rounded text-sm hover:bg-blue-600 transition-colors"
                    >
                        👍 {dog.likes ?? 0}
                    </button>
                </div>
            </div>
        </Link>
    );
};

export default DogCard;