import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import useStore from '../store/useStore';

const Header = () => {
    const { websiteSettings, loadWebsiteSettings, favorites } = useStore();

    useEffect(() => {
        loadWebsiteSettings();
    }, [loadWebsiteSettings]);

    return (
        <header className="bg-blue-600 text-white shadow-lg">
            <div className="container mx-auto px-4 py-4">
                <div className="flex items-center justify-between">
                    <Link to="/" className="flex items-center space-x-3">
                        {websiteSettings?.logo_url && (
                            <img 
                                src={websiteSettings.logo_url} 
                                alt="Logo" 
                                className="h-10 w-10 object-contain"
                            />
                        )}
                        <h1 className="text-2xl font-bold">
                            {websiteSettings?.site_name || 'Dogon'}
                        </h1>
                    </Link>
                    
                    <nav className="hidden md:flex space-x-6">
                        <Link to="/" className="hover:text-blue-200 transition-colors">
                            Home
                        </Link>
                        <Link to="/about" className="hover:text-blue-200 transition-colors">
                            About
                        </Link>
                        <Link to="/favorites" className="hover:text-blue-200 transition-colors flex items-center space-x-1">
                            <span>Favorites</span>
                            {favorites.length > 0 && (
                                <span className="bg-yellow-400 text-black text-xs px-2 py-1 rounded-full">
                                    {favorites.length}
                                </span>
                            )}
                        </Link>
                        <Link to="/contact" className="hover:text-blue-200 transition-colors">
                            Contact
                        </Link>
                    </nav>
                    
                    {/* Mobile menu button */}
                    <button className="md:hidden">
                        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                        </svg>
                    </button>
                </div>
            </div>
        </header>
    );
};

export default Header;