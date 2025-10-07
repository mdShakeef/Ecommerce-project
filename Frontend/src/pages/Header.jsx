import React from 'react';
import { Link } from 'react-router-dom';

const Header = () => {
    return (
        <header className="bg-white shadow-md sticky top-0 z-50">
            <div className="container mx-auto px-4">
                <nav className="flex justify-between items-center py-4">
                    <div className="flex items-center space-x-8">
                        <Link to="/" className="text-2xl font-bold text-gray-800">
                            CEYLOSOFT
                        </Link>
                        <ul className="hidden md:flex items-center space-x-6">
                            <li>
                                <Link to="/" className="text-gray-600 hover:text-gray-900">Home</Link>
                            </li>
                            {/* You can add more links like "Shop", "About", etc. here */}
                        </ul>
                    </div>

                    <div className="flex-1 max-w-md mx-4">
                        <div className="relative">
                            <input
                                type="search"
                                placeholder="Search for products..."
                                className="w-full bg-gray-100 border border-gray-200 text-gray-800 rounded-full py-2 px-4 pl-10 focus:outline-none focus:ring-2 focus:ring-blue-500"
                            />
                            <div className="absolute top-0 left-0 mt-2 ml-3">
                                <svg className="w-6 h-6 text-gray-500" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"></path></svg>
                            </div>
                        </div>
                    </div>

                    <div className="flex items-center space-x-6">
                        <Link to="/cart" className="text-gray-600 hover:text-gray-900 relative">
                            <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z"></path></svg>
                            {/* Optional: Add a badge for cart item count */}
                            {/* <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs rounded-full h-5 w-5 flex items-center justify-center">3</span> */}
                        </Link>
                        <Link to="/profile" className="text-gray-600 hover:text-gray-900">
                            <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"></path></svg>
                        </Link>
                        {/* This is a placeholder for authentication logic */}
                        {false ? (
                             <Link to="/profile" className="text-gray-600 hover:text-gray-900">
                                <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"></path></svg>
                            </Link>
                        ) : (
                            <Link to="/login" className="bg-blue-500 hover:bg-blue-600 text-white font-bold py-2 px-4 rounded-full text-sm">
                                Login
                            </Link>
                        )}
                    </div>
                </nav>
            </div>
        </header>
    );
};

export default Header;