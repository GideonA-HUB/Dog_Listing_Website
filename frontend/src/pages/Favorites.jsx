import React from 'react';
import { Link } from 'react-router-dom';
import useStore from '../store/useStore';
import DogCard from '../components/DogCard';

const Favorites = () => {
    const { favorites } = useStore();

    if (favorites.length === 0) {
        return (
            <div className="container mx-auto p-4 text-center">
                <h1 className="text-3xl font-bold mb-4">Your Favorites</h1>
                <div className="bg-gray-100 rounded-lg p-8">
                    <div className="text-6xl mb-4">🤍</div>
                    <h2 className="text-2xl font-semibold text-gray-600 mb-2">No favorites yet</h2>
                    <p className="text-gray-500 mb-6">Start adding dogs to your favorites to see them here!</p>
                    <Link 
                        to="/" 
                        className="bg-blue-500 text-white px-6 py-3 rounded-lg hover:bg-blue-600 transition-colors"
                    >
                        Browse Dogs
                    </Link>
                </div>
            </div>
        );
    }

    return (
        <div className="container mx-auto p-4">
            <h1 className="text-3xl font-bold mb-6">Your Favorites ({favorites.length})</h1>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {favorites.map(dog => (
                    <DogCard key={dog.id} dog={dog} />
                ))}
            </div>
        </div>
    );
};

export default Favorites;
