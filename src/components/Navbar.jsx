import React, { useState } from "react";
import { Link, useLocation } from "react-router-dom";

const Navbar = () => {
  const location = useLocation();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const isActive = (path) => location.pathname === path;

  return (
    <nav className=" bg-[#e4d6bd] text-dark-green shadow-md">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          {/* Logo */}
          <Link
            to="/"
            className="flex  w-40 flex-shrink-0 items-center"
            aria-label="BHOJEYORA home"
          >
            <img
              src="/Bhojeyora%20Vegetarian%20Logo.png"
              alt="BHOJEYORA — Pure Vegetarian Recipes"
              className="h-full w-full"
            />
          </Link>

          {/* Navigation Links */}
          <div className="hidden md:flex space-x-8">
            <Link
              to="/"
              className={`border-b-2 py-2 transition-colors duration-200 font-semibold ${
                isActive("/")
                  ? "border-amber-500 text-hunter-green"
                  : "border-transparent text-cafe-noir hover:border-amber-400 hover:text-hunter-green"
              }`}
            >
              Home
            </Link>
            <Link
              to="/recipes"
              className={`border-b-2 py-2 transition-colors duration-200 font-semibold ${
                isActive("/recipes")
                  ? "border-amber-500 text-hunter-green"
                  : "border-transparent text-cafe-noir hover:border-amber-400 hover:text-hunter-green"
              }`}
            >
              Recipes
            </Link>
            <Link
              to="/categories"
              className={`border-b-2 py-2 transition-colors duration-200 font-semibold ${
                isActive("/categories")
                  ? "border-amber-500 text-hunter-green"
                  : "border-transparent text-cafe-noir hover:border-amber-400 hover:text-hunter-green"
              }`}
            >
              Categories
            </Link>
            <Link
              to="/about"
              className={`border-b-2 py-2 transition-colors duration-200 font-semibold ${
                isActive("/about")
                  ? "border-amber-500 text-hunter-green"
                  : "border-transparent text-cafe-noir hover:border-amber-400 hover:text-hunter-green"
              }`}
            >
              About
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden text-dark-green hover:text-hunter-green"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            <svg
              className="h-6 w-6"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M4 6h16M4 12h16M4 18h16"
              />
            </svg>
          </button>
        </div>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <div className="md:hidden py-4 space-y-3 border-t border-dark-green/20">
            <Link
              to="/"
              onClick={() => setMobileMenuOpen(false)}
              className={`block py-2 transition-colors ${
                isActive("/")
                  ? "font-semibold text-hunter-green"
                  : "text-cafe-noir hover:text-hunter-green"
              }`}
            >
              Home
            </Link>
            <Link
              to="/recipes"
              onClick={() => setMobileMenuOpen(false)}
              className={`block py-2 transition-colors ${
                isActive("/recipes")
                  ? "font-semibold text-hunter-green"
                  : "text-cafe-noir hover:text-hunter-green"
              }`}
            >
              Recipes
            </Link>
            <Link
              to="/categories"
              onClick={() => setMobileMenuOpen(false)}
              className={`block py-2 transition-colors ${
                isActive("/categories")
                  ? "font-semibold text-hunter-green"
                  : "text-cafe-noir hover:text-hunter-green"
              }`}
            >
              Categories
            </Link>
            <Link
              to="/about"
              onClick={() => setMobileMenuOpen(false)}
              className={`block py-2 transition-colors ${
                isActive("/about")
                  ? "font-semibold text-hunter-green"
                  : "text-cafe-noir hover:text-hunter-green"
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
