import React, { useEffect, useState, useCallback } from 'react';
import useStore from '../store/useStore';
import DogCard from './DogCard';

const DogList = () => {
    const { dogs, loadDogs, loading } = useStore();
    const [page, setPage] = useState(1);
    const [hasMore, setHasMore] = useState(true);

    useEffect(() => {
        loadDogs();
    }, [loadDogs]);

    // Smooth scrolling effect
    useEffect(() => {
        const handleScroll = () => {
            if (window.innerHeight + document.documentElement.scrollTop >= document.documentElement.offsetHeight - 1000) {
                if (hasMore && !loading) {
                    setPage(prev => prev + 1);
                }
            }
        };

        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, [hasMore, loading]);

    // Load more dogs when page changes
    useEffect(() => {
        if (page > 1) {
            loadMoreDogs();
        }
    }, [page]);

    const loadMoreDogs = useCallback(async () => {
        try {
            // This would be implemented with pagination API
            // For now, we'll just show a loading indicator
            console.log('Loading more dogs...');
        } catch (error) {
            console.error('Error loading more dogs:', error);
        }
    }, []);

    if (loading && dogs.length === 0) {
        return (
            <div className="flex justify-center items-center py-12">
                <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
            </div>
        );
    }

    return (
        <div className="space-y-8">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {dogs.map((dog, index) => (
                    <div 
                        key={dog.id} 
                        className="animate-fade-in"
                        style={{
                            animationDelay: `${index * 0.1}s`,
                            animationFillMode: 'both'
                        }}
                    >
                        <DogCard dog={dog} />
                    </div>
                ))}
            </div>
            
            {loading && dogs.length > 0 && (
                <div className="flex justify-center py-8">
                    <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
                </div>
            )}
            
            {!hasMore && dogs.length > 0 && (
                <div className="text-center py-8 text-gray-500">
                    <p>You've reached the end of our dog listings!</p>
                </div>
            )}
        </div>
    );
};

export default DogList;