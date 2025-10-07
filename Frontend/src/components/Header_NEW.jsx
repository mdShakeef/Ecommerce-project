import React, { useState, useRef, useEffect } from 'react';
import './Header.css';
import { Link, NavLink } from 'react-router-dom';
import { useSelector, useDispatch } from 'react-redux';
import { logout as logoutAction } from '../store/slices/authSlice.js';
import { useNavigate } from 'react-router-dom';

const Header = () => {
    const { token, user } = useSelector((state) => state.auth);
    const isAuthenticated = !!token;
    const totalQuantity = useSelector((state) => state.cart.totalQuantity);
    const dispatch = useDispatch();
    const navigate = useNavigate();
    const [isProfileDropdownOpen, setProfileDropdownOpen] = useState(false);
    const [isMobileMenuOpen, setMobileMenuOpen] = useState(false);
    const dropdownRef = useRef(null);
    const [theme, setTheme] = useState(() => {
        return localStorage.getItem('theme') || 'light';
    });

    const handleLogout = () => {
        dispatch(logoutAction());
        setProfileDropdownOpen(false);
        navigate('/login');
    };

    const toggleTheme = () => {
        const newTheme = theme === 'light' ? 'dark' : 'light';
        setTheme(newTheme);
        localStorage.setItem('theme', newTheme);
        document.body.setAttribute('data-theme', newTheme);
    };

    useEffect(() => {
        document.body.setAttribute('data-theme', theme);
    }, [theme]);

    useEffect(() => {
        const handleClickOutside = (event) => {
            if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
                setProfileDropdownOpen(false);
            }
        };
        document.addEventListener("mousedown", handleClickOutside);
        return () => {
            document.removeEventListener("mousedown", handleClickOutside);
        };
    }, []);

    return (
        <header className="sticky top-0 z-50 bg-white/95 dark:bg-gray-900/95 backdrop-blur-md shadow-lg border-b border-gray-200 dark:border-gray-800 transition-all duration-300">
            <nav className="container mx-auto flex justify-between items-center py-4 px-4 sm:px-6 lg:px-8">
                {/* Logo with Gradient & Glow Effect */}
                <Link to="/" className="flex items-center space-x-3 group">
                    <div className="relative">
                        <div className="absolute inset-0 bg-gradient-to-r from-blue-600 to-cyan-500 rounded-xl blur opacity-75 group-hover:opacity-100 transition-opacity duration-300"></div>
                        <div className="relative bg-gradient-to-r from-blue-600 to-cyan-500 p-2.5 rounded-xl shadow-lg group-hover:shadow-xl transition-all duration-300 group-hover:scale-110">
                            <svg className="w-7 h-7 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
                            </svg>
                        </div>
                    </div>
                    <span className="text-2xl sm:text-3xl font-bold bg-gradient-to-r from-blue-600 via-cyan-500 to-blue-600 bg-clip-text text-transparent">
                        CEYLOSOFT
                    </span>
                </Link>

                {/* Desktop Menu */}
                <ul className="hidden md:flex items-center space-x-2">
                    <li>
                        <NavLink 
                            to="/" 
                            className={({ isActive }) => 
                                `px-4 py-2 rounded-lg font-medium transition-all duration-300 ${
                                    isActive 
                                        ? 'bg-gradient-to-r from-blue-500 to-cyan-500 text-white shadow-md transform scale-105' 
                                        : 'text-gray-700 dark:text-gray-300 hover:bg-blue-50 dark:hover:bg-gray-800 hover:text-blue-600'
                                }`
                            }
                        >
                            Home
                        </NavLink>
                    </li>
                    {isAuthenticated && user?.isAdmin && (
                        <li>
                            <NavLink 
                                to="/admin" 
                                className={({ isActive }) => 
                                    `px-4 py-2 rounded-lg font-medium transition-all duration-300 flex items-center space-x-1 ${
                                        isActive 
                                            ? 'bg-gradient-to-r from-amber-500 to-orange-500 text-white shadow-md transform scale-105' 
                                            : 'text-gray-700 dark:text-gray-300 hover:bg-amber-50 dark:hover:bg-gray-800 hover:text-amber-600'
                                    }`
                                }
                            >
                                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                                </svg>
                                <span>Admin</span>
                            </NavLink>
                        </li>
                    )}
                    <li>
                        <NavLink 
                            to="/cart" 
                            className={({ isActive }) => 
                                `relative px-4 py-2 rounded-lg font-medium transition-all duration-300 flex items-center space-x-2 ${
                                    isActive 
                                        ? 'bg-gradient-to-r from-blue-500 to-cyan-500 text-white shadow-md transform scale-105' 
                                        : 'text-gray-700 dark:text-gray-300 hover:bg-blue-50 dark:hover:bg-gray-800 hover:text-blue-600'
                                }`
                            }
                        >
                            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" />
                            </svg>
                            <span>Cart</span>
                            {totalQuantity > 0 && (
                                <span className="absolute -top-1 -right-1 bg-gradient-to-r from-red-500 to-pink-500 text-white text-xs font-bold rounded-full h-5 w-5 flex items-center justify-center animate-pulse shadow-lg">
                                    {totalQuantity}
                                </span>
                            )}
                        </NavLink>
                    </li>
                    {isAuthenticated ? (
                        <li className="relative ml-2" ref={dropdownRef}>
                            <button 
                                onClick={() => setProfileDropdownOpen(!isProfileDropdownOpen)} 
                                className="flex items-center space-x-2 px-4 py-2 rounded-lg bg-gradient-to-r from-blue-600 to-cyan-500 text-white hover:from-blue-700 hover:to-cyan-600 transition-all duration-300 shadow-md hover:shadow-xl hover:scale-105 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2"
                            >
                                <div className="w-8 h-8 bg-white/20 rounded-full flex items-center justify-center">
                                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                                    </svg>
                                </div>
                                <span className="font-semibold hidden sm:block">{user?.name || 'Profile'}</span>
                                <svg className={`w-4 h-4 transition-transform duration-300 ${isProfileDropdownOpen ? 'rotate-180' : ''}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7" />
                                </svg>
                            </button>
                            {isProfileDropdownOpen && (
                                <div className="absolute right-0 mt-2 w-56 bg-white dark:bg-gray-800 rounded-xl shadow-2xl py-2 border border-gray-200 dark:border-gray-700 profile-dropdown animate-fadeIn">
                                    <div className="px-4 py-3 border-b border-gray-200 dark:border-gray-700">
                                        <p className="text-sm font-semibold text-gray-900 dark:text-white">{user?.name}</p>
                                        <p className="text-xs text-gray-500 dark:text-gray-400 truncate">{user?.email}</p>
                                    </div>
                                    <Link 
                                        to="/profile" 
                                        onClick={() => setProfileDropdownOpen(false)}
                                        className="flex items-center space-x-2 px-4 py-2.5 text-sm text-gray-700 dark:text-gray-300 hover:bg-blue-50 dark:hover:bg-gray-700 hover:text-blue-600 transition-colors"
                                    >
                                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                                        </svg>
                                        <span>My Profile</span>
                                    </Link>
                                    <button 
                                        onClick={handleLogout} 
                                        className="w-full flex items-center space-x-2 px-4 py-2.5 text-sm text-red-600 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-900/20 transition-colors"
                                    >
                                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
                                        </svg>
                                        <span>Logout</span>
                                    </button>
                                </div>
                            )}
                        </li>
                    ) : (
                        <li className="ml-2">
                            <NavLink 
                                to="/login" 
                                className="px-6 py-2 rounded-lg bg-gradient-to-r from-blue-600 to-cyan-500 text-white font-semibold hover:from-blue-700 hover:to-cyan-600 transition-all duration-300 shadow-md hover:shadow-xl hover:scale-105"
                            >
                                Login
                            </NavLink>
                        </li>
                    )}
                    <li className="ml-2">
                        <button 
                            onClick={toggleTheme} 
                            className="p-2.5 rounded-lg bg-gradient-to-br from-amber-400 to-orange-500 dark:from-blue-600 dark:to-indigo-700 text-white hover:scale-110 transition-all duration-300 shadow-md hover:shadow-lg focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-amber-500 dark:focus:ring-blue-500"
                            aria-label="Toggle theme"
                        >
                            {theme === 'light' ? (
                                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z" />
                                </svg>
                            ) : (
                                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z" />
                                </svg>
                            )}
                        </button>
                    </li>
                </ul>

                {/* Mobile Menu Button */}
                <div className="flex items-center space-x-3 md:hidden">
                    <button 
                        onClick={toggleTheme} 
                        className="p-2 rounded-lg bg-gradient-to-br from-amber-400 to-orange-500 dark:from-blue-600 dark:to-indigo-700 text-white transition-all duration-300 shadow-md"
                    >
                        {theme === 'light' ? (
                            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z" />
                            </svg>
                        ) : (
                            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z" />
                            </svg>
                        )}
                    </button>
                    <div 
                        className={`hamburger ${isMobileMenuOpen ? 'open' : ''}`} 
                        onClick={() => setMobileMenuOpen(!isMobileMenuOpen)}
                    >
                        <div className="hamburger-top"></div>
                        <div className="hamburger-middle"></div>
                        <div className="hamburger-bottom"></div>
                    </div>
                </div>
            </nav>

            {/* Mobile Menu */}
            <div className={`mobile-menu ${isMobileMenuOpen ? 'open' : ''}`}>
                <ul className="flex flex-col space-y-2 py-4 px-4">
                    <li>
                        <NavLink 
                            to="/" 
                            onClick={() => setMobileMenuOpen(false)}
                            className={({ isActive }) => 
                                `block px-4 py-3 rounded-lg font-medium transition-all duration-300 ${
                                    isActive 
                                        ? 'bg-gradient-to-r from-blue-500 to-cyan-500 text-white shadow-md' 
                                        : 'text-gray-700 dark:text-gray-300 hover:bg-blue-50 dark:hover:bg-gray-800'
                                }`
                            }
                        >
                            Home
                        </NavLink>
                    </li>
                    {isAuthenticated && user?.isAdmin && (
                        <li>
                            <NavLink 
                                to="/admin" 
                                onClick={() => setMobileMenuOpen(false)}
                                className={({ isActive }) => 
                                    `block px-4 py-3 rounded-lg font-medium transition-all duration-300 ${
                                        isActive 
                                            ? 'bg-gradient-to-r from-amber-500 to-orange-500 text-white shadow-md' 
                                            : 'text-gray-700 dark:text-gray-300 hover:bg-amber-50 dark:hover:bg-gray-800'
                                    }`
                                }
                            >
                                Admin Dashboard
                            </NavLink>
                        </li>
                    )}
                    <li>
                        <NavLink 
                            to="/cart" 
                            onClick={() => setMobileMenuOpen(false)}
                            className={({ isActive }) => 
                                `flex items-center justify-between px-4 py-3 rounded-lg font-medium transition-all duration-300 ${
                                    isActive 
                                        ? 'bg-gradient-to-r from-blue-500 to-cyan-500 text-white shadow-md' 
                                        : 'text-gray-700 dark:text-gray-300 hover:bg-blue-50 dark:hover:bg-gray-800'
                                }`
                            }
                        >
                            <span>Cart</span>
                            {totalQuantity > 0 && (
                                <span className="bg-gradient-to-r from-red-500 to-pink-500 text-white text-xs font-bold rounded-full h-6 w-6 flex items-center justify-center shadow-lg">
                                    {totalQuantity}
                                </span>
                            )}
                        </NavLink>
                    </li>
                    {isAuthenticated ? (
                        <>
                            <li>
                                <NavLink 
                                    to="/profile" 
                                    onClick={() => setMobileMenuOpen(false)}
                                    className={({ isActive }) => 
                                        `block px-4 py-3 rounded-lg font-medium transition-all duration-300 ${
                                            isActive 
                                                ? 'bg-gradient-to-r from-blue-500 to-cyan-500 text-white shadow-md' 
                                                : 'text-gray-700 dark:text-gray-300 hover:bg-blue-50 dark:hover:bg-gray-800'
                                        }`
                                    }
                                >
                                    Profile
                                </NavLink>
                            </li>
                            <li>
                                <button 
                                    onClick={() => { handleLogout(); setMobileMenuOpen(false); }} 
                                    className="w-full text-left px-4 py-3 rounded-lg font-medium text-red-600 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-900/20 transition-colors"
                                >
                                    Logout
                                </button>
                            </li>
                        </>
                    ) : (
                        <li>
                            <NavLink 
                                to="/login" 
                                onClick={() => setMobileMenuOpen(false)}
                                className="block text-center px-4 py-3 rounded-lg bg-gradient-to-r from-blue-600 to-cyan-500 text-white font-semibold hover:from-blue-700 hover:to-cyan-600 transition-all duration-300 shadow-md"
                            >
                                Login
                            </NavLink>
                        </li>
                    )}
                </ul>
            </div>
        </header>
    );
};

export default Header;
