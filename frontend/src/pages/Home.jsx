import React, { useEffect } from 'react';
import DogList from '../components/DogList';
import useStore from '../store/useStore';

const Home = () => {
    const { websiteSettings, loadWebsiteSettings } = useStore();

    useEffect(() => {
        loadWebsiteSettings();
    }, [loadWebsiteSettings]);

    return (
        <div className="container mx-auto p-4">
            <div className="text-center mb-8">
                <h1 className="text-4xl font-bold text-gray-800 mb-4">
                    Welcome to {websiteSettings?.site_name || 'Dogon'}
                </h1>
                {websiteSettings?.description && (
                    <p className="text-lg text-gray-600 max-w-2xl mx-auto">
                        {websiteSettings.description}
                    </p>
                )}
            </div>
            <DogList />
        </div>
    );
};

export default Home;