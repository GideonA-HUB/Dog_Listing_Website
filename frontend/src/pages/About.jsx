import React from 'react';
import useStore from '../store/useStore';

const About = () => {
    const { websiteSettings } = useStore();

    return (
        <div className="container mx-auto p-4 max-w-6xl">
            <div className="text-center mb-12">
                <h1 className="text-4xl font-bold text-gray-800 mb-4">About {websiteSettings?.site_name || 'Dogon'}</h1>
                <p className="text-lg text-gray-600 max-w-3xl mx-auto">
                    {websiteSettings?.description || 
                        'Your trusted marketplace for finding the perfect dog companion. Browse our collection of healthy, well-cared-for dogs from reputable breeders and owners.'
                    }
                </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-16">
                {/* Our Mission */}
                <div className="bg-white p-8 rounded-lg shadow-lg">
                    <div className="flex items-center mb-6">
                        <div className="bg-blue-100 p-3 rounded-full mr-4">
                            <svg className="w-8 h-8 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                            </svg>
                        </div>
                        <h2 className="text-2xl font-semibold text-gray-800">Our Mission</h2>
                    </div>
                    <p className="text-gray-600 leading-relaxed">
                        We believe every dog deserves a loving home and every family deserves the perfect companion. 
                        Our mission is to connect responsible dog owners with caring families, ensuring that each 
                        adoption is a match made in heaven. We're committed to promoting responsible pet ownership 
                        and supporting the well-being of all dogs in our community.
                    </p>
                </div>

                {/* Our Values */}
                <div className="bg-white p-8 rounded-lg shadow-lg">
                    <div className="flex items-center mb-6">
                        <div className="bg-green-100 p-3 rounded-full mr-4">
                            <svg className="w-8 h-8 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                            </svg>
                        </div>
                        <h2 className="text-2xl font-semibold text-gray-800">Our Values</h2>
                    </div>
                    <ul className="space-y-3 text-gray-600">
                        <li className="flex items-start">
                            <svg className="w-5 h-5 text-green-500 mt-1 mr-3 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                                <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                            </svg>
                            <span>Transparency in all our transactions</span>
                        </li>
                        <li className="flex items-start">
                            <svg className="w-5 h-5 text-green-500 mt-1 mr-3 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                                <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                            </svg>
                            <span>Health and safety of all dogs</span>
                        </li>
                        <li className="flex items-start">
                            <svg className="w-5 h-5 text-green-500 mt-1 mr-3 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                                <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                            </svg>
                            <span>Responsible breeding practices</span>
                        </li>
                        <li className="flex items-start">
                            <svg className="w-5 h-5 text-green-500 mt-1 mr-3 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                                <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                            </svg>
                            <span>Supporting our community</span>
                        </li>
                    </ul>
                </div>
            </div>

            {/* Why Choose Us */}
            <div className="mb-16">
                <h2 className="text-3xl font-bold text-center text-gray-800 mb-12">Why Choose {websiteSettings?.site_name || 'Dogon'}?</h2>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    <div className="text-center">
                        <div className="bg-blue-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                            <svg className="w-8 h-8 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                            </svg>
                        </div>
                        <h3 className="text-xl font-semibold text-gray-800 mb-2">Verified Sellers</h3>
                        <p className="text-gray-600">
                            All our dog listings come from verified, reputable breeders and owners who meet our strict standards.
                        </p>
                    </div>

                    <div className="text-center">
                        <div className="bg-green-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                            <svg className="w-8 h-8 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                            </svg>
                        </div>
                        <h3 className="text-xl font-semibold text-gray-800 mb-2">Health Guarantee</h3>
                        <p className="text-gray-600">
                            Every dog comes with health records and vaccination certificates to ensure your new companion is healthy.
                        </p>
                    </div>

                    <div className="text-center">
                        <div className="bg-purple-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                            <svg className="w-8 h-8 text-purple-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M18.364 5.636l-3.536 3.536m0 5.656l3.536 3.536M9.172 9.172L5.636 5.636m3.536 9.192L5.636 18.364M12 2.25a9.75 9.75 0 100 19.5 9.75 9.75 0 000-19.5z" />
                            </svg>
                        </div>
                        <h3 className="text-xl font-semibold text-gray-800 mb-2">24/7 Support</h3>
                        <p className="text-gray-600">
                            Our dedicated support team is here to help you throughout your dog adoption journey.
                        </p>
                    </div>
                </div>
            </div>

            {/* Contact CTA */}
            <div className="bg-blue-50 rounded-lg p-8 text-center">
                <h2 className="text-2xl font-bold text-gray-800 mb-4">Ready to Find Your Perfect Companion?</h2>
                <p className="text-gray-600 mb-6">
                    Browse our collection of healthy, well-cared-for dogs and find your new best friend today.
                </p>
                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                    <a 
                        href="/" 
                        className="bg-blue-600 text-white px-8 py-3 rounded-lg hover:bg-blue-700 transition-colors font-semibold"
                    >
                        Browse Dogs
                    </a>
                    <a 
                        href="/contact" 
                        className="bg-white text-blue-600 px-8 py-3 rounded-lg border-2 border-blue-600 hover:bg-blue-50 transition-colors font-semibold"
                    >
                        Contact Us
                    </a>
                </div>
            </div>
        </div>
    );
};

export default About;
