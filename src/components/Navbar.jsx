import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';

const Navbar = () => {
  const location = useLocation();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const isActive = (path) => location.pathname === path;

  return (
    <nav className="bg-dark-green text-khaki shadow-lg">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          {/* Logo */}
          <Link to="/" className="flex-shrink-0">
            <h1 className="text-2xl font-bold text-khaki">RecipeHub</h1>
          </Link>
          
          {/* Navigation Links */}
          <div className="hidden md:flex space-x-8">
            <Link 
              to="/" 
              className={`transition-colors duration-200 font-medium ${
                isActive('/') ? 'text-white' : 'text-khaki hover:text-white'
              }`}
            >
              Home
            </Link>
            <Link 
              to="/recipes" 
              className={`transition-colors duration-200 font-medium ${
                isActive('/recipes') ? 'text-white' : 'text-khaki hover:text-white'
              }`}
            >
              Recipes
            </Link>
            <Link 
              to="/categories" 
              className={`transition-colors duration-200 font-medium ${
                isActive('/categories') ? 'text-white' : 'text-khaki hover:text-white'
              }`}
            >
              Categories
            </Link>
            <Link 
              to="/about" 
              className={`transition-colors duration-200 font-medium ${
                isActive('/about') ? 'text-white' : 'text-khaki hover:text-white'
              }`}
            >
              About
            </Link>
          </div>
          
          {/* Mobile Menu Button */}
          <button 
            className="md:hidden text-khaki hover:text-white"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          </button>
        </div>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <div className="md:hidden py-4 space-y-3 border-t border-khaki/20">
            <Link 
              to="/" 
              onClick={() => setMobileMenuOpen(false)}
              className={`block py-2 transition-colors ${
                isActive('/') ? 'text-white' : 'text-khaki hover:text-white'
              }`}
            >
              Home
            </Link>
            <Link 
              to="/recipes" 
              onClick={() => setMobileMenuOpen(false)}
              className={`block py-2 transition-colors ${
                isActive('/recipes') ? 'text-white' : 'text-khaki hover:text-white'
              }`}
            >
              Recipes
            </Link>
            <Link 
              to="/categories" 
              onClick={() => setMobileMenuOpen(false)}
              className={`block py-2 transition-colors ${
                isActive('/categories') ? 'text-white' : 'text-khaki hover:text-white'
              }`}
            >
              Categories
            </Link>
            <Link 
              to="/about" 
              onClick={() => setMobileMenuOpen(false)}
              className={`block py-2 transition-colors ${
                isActive('/about') ? 'text-white' : 'text-khaki hover:text-white'
              }`}
            >
              About
            </Link>
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navbar;

