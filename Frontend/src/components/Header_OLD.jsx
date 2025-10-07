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
    const [theme, setTheme] = useState('light');

    const handleLogout = () => {
        dispatch(logoutAction());
        navigate('/login');
    };

    const toggleTheme = () => {
        const newTheme = theme === 'light' ? 'dark' : 'light';
        setTheme(newTheme);
        document.body.setAttribute('data-theme', newTheme);
    };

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
    }, [dropdownRef]);

    return (
        <header className="bg-surface-color shadow-md sticky top-0 z-50">
            <nav className="container mx-auto flex justify-between items-center py-4 px-4 sm:px-6 lg:px-8">
                <Link to="/" className="text-2xl font-bold text-primary">
                    CEYLOSOFT
                </Link>

                {/* Desktop Menu */}
                <ul className="hidden md:flex items-center space-x-8">
                    <li><NavLink to="/" className="text-text-color hover:text-primary transition-colors">Home</NavLink></li>
                    {isAuthenticated && user?.isAdmin && (
                        <li><NavLink to="/admin" className="text-text-color hover:text-primary transition-colors">Admin</NavLink></li>
                    )}
                    <li><NavLink to="/cart" className="text-text-color hover:text-primary transition-colors">Cart ({totalQuantity})</NavLink></li>
                    {isAuthenticated ? (
                        <li className="relative" ref={dropdownRef}>
                            <button onClick={() => setProfileDropdownOpen(!isProfileDropdownOpen)} className="flex items-center space-x-2 focus:outline-none">
                                <span className="font-semibold text-text-color">{user?.name || 'Profile'}</span>
                                <svg className="w-4 h-4 text-text-color" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" /></svg>
                            </button>
                            {isProfileDropdownOpen && (
                                <div className="absolute right-0 mt-2 w-48 bg-surface-color rounded-lg shadow-lg py-1">
                                    <Link to="/profile" className="block px-4 py-2 text-text-color hover:bg-bg-color rounded-t-lg">
                                        Profile
                                    </Link>
                                    <button onClick={handleLogout} className="w-full text-left block px-4 py-2 text-text-color hover:bg-bg-color rounded-b-lg">Logout</button>
                                </div>
                            )}
                        </li>
                    ) : (
                        <li><NavLink to="/login" className="text-text-color hover:text-primary transition-colors">Login</NavLink></li>
                    )}
                    <li>
                        <button onClick={toggleTheme} className="btn btn-secondary">
                            {theme === 'light' ? 'Dark' : 'Light'}
                        </button>
                    </li>
                </ul>

                {/* Mobile Menu Button */}
                <div className={`md:hidden hamburger ${isMobileMenuOpen ? 'open' : ''}`} onClick={() => setMobileMenuOpen(!isMobileMenuOpen)}>
                    <div className="hamburger-top"></div>
                    <div className="hamburger-middle"></div>
                    <div className="hamburger-bottom"></div>
                </div>
            </nav>

            {/* Mobile Menu */}
            <div className={`mobile-menu ${isMobileMenuOpen ? 'open' : ''}`}>
                <ul className="flex flex-col items-center space-y-4 py-4">
                    <li><NavLink to="/" className="text-text-color hover:text-primary transition-colors" onClick={() => setMobileMenuOpen(false)}>Home</NavLink></li>
                    {isAuthenticated && user?.isAdmin && (
                        <li><NavLink to="/admin" className="text-text-color hover:text-primary transition-colors" onClick={() => setMobileMenuOpen(false)}>Admin</NavLink></li>
                    )}
                    <li><NavLink to="/cart" className="text-text-color hover:text-primary transition-colors" onClick={() => setMobileMenuOpen(false)}>Cart ({totalQuantity})</NavLink></li>
                    {isAuthenticated ? (
                        <>
                            <li><NavLink to="/profile" className="text-text-color hover:text-primary transition-colors" onClick={() => setMobileMenuOpen(false)}>Profile</NavLink></li>
                            <li><button onClick={() => { handleLogout(); setMobileMenuOpen(false); }} className="text-text-color hover:text-primary transition-colors">Logout</button></li>
                        </>
                    ) : (
                        <li><NavLink to="/login" className="text-text-color hover:text-primary transition-colors" onClick={() => setMobileMenuOpen(false)}>Login</NavLink></li>
                    )}
                    <li>
                        <button onClick={toggleTheme} className="btn btn-secondary mt-4">
                            {theme === 'light' ? 'Dark' : 'Light'}
                        </button>
                    </li>
                </ul>
            </div>
        </header>
    );
};

export default Header;