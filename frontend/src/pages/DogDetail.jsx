import React from 'react';
import { useParams, Link } from 'react-router-dom';
import useStore from '../store/useStore';

const DogDetail = () => {
    const { id } = useParams();
    const { dogDetails, loadDogDetails, likeDog, addFavorite, removeFavorite, favorites, loading } = useStore();
    const isFavorite = favorites.find((d) => d.id === parseInt(id));

    React.useEffect(() => {
        if (!dogDetails || dogDetails.id !== parseInt(id)) {
            loadDogDetails(id);
        }
    }, [id, dogDetails, loadDogDetails]);

    const handleLike = () => {
        likeDog(id);
    };

    const handleFavorite = () => {
        if (isFavorite) {
            removeFavorite(parseInt(id));
        } else {
            addFavorite(dogDetails);
        }
    };

    if (loading) {
        return (
            <div className="flex justify-center items-center min-h-screen">
                <div className="text-xl">Loading...</div>
            </div>
        );
    }

    if (!dogDetails) {
        return (
            <div className="flex justify-center items-center min-h-screen">
                <div className="text-xl">Dog not found</div>
            </div>
        );
    }

    return (
        <div className="container mx-auto p-4 max-w-4xl">
            <Link to="/" className="text-blue-500 hover:underline mb-4 block">← Back to Home</Link>
            
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                <div>
                    <img 
                        src={dogDetails.photo_url || dogDetails.photo} 
                        alt={dogDetails.name} 
                        className="w-full h-96 object-cover rounded-lg shadow-lg" 
                    />
                </div>
                
                <div className="space-y-4">
                    <h1 className="text-3xl font-bold">{dogDetails.name}</h1>
                    <p className="text-xl text-gray-600">{dogDetails.breed}</p>
                    <p className="text-2xl font-bold text-green-600">${dogDetails.price}</p>
                    
                    <div className="space-y-2">
                        <p><strong>Age:</strong> {dogDetails.age} years</p>
                        <p><strong>Location:</strong> {dogDetails.location}</p>
                        <p><strong>Status:</strong> 
                            <span className={`ml-2 px-2 py-1 rounded text-sm ${
                                dogDetails.is_available ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'
                            }`}>
                                {dogDetails.is_available ? 'Available' : 'Not Available'}
                            </span>
                        </p>
                        <p><strong>Likes:</strong> {dogDetails.likes || 0}</p>
                    </div>
                    
                    <div className="space-y-4">
                        <h3 className="text-lg font-semibold">Description</h3>
                        <p className="text-gray-700">{dogDetails.description}</p>
                    </div>
                    
                    <div className="flex gap-4 pt-4">
                        <button 
                            onClick={handleLike}
                            className="flex-1 bg-blue-500 text-white py-2 px-4 rounded hover:bg-blue-600 transition-colors"
                        >
                            Like ({dogDetails.likes || 0})
                        </button>
                        <button 
                            onClick={handleFavorite}
                            className={`flex-1 py-2 px-4 rounded transition-colors ${
                                isFavorite 
                                    ? 'bg-yellow-500 text-white hover:bg-yellow-600' 
                                    : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
                            }`}
                        >
                            {isFavorite ? 'Remove from Favorites' : 'Add to Favorites'}
                        </button>
                    </div>
                    
                    <button 
                        className={`w-full py-3 px-4 rounded text-lg font-semibold transition-colors ${
                            dogDetails.is_available 
                                ? 'bg-green-500 text-white hover:bg-green-600' 
                                : 'bg-gray-300 text-gray-500 cursor-not-allowed'
                        }`}
                        disabled={!dogDetails.is_available}
                    >
                        {dogDetails.is_available ? 'Buy Now' : 'Not Available'}
                    </button>
                </div>
            </div>
        </div>
    );
};

export default DogDetail;