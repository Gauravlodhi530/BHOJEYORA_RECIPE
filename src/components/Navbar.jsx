import React, { useEffect, useState } from "react";
import { Link, useLocation } from "react-router-dom";

const Navbar = () => {
  const location = useLocation();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    setMobileMenuOpen(false);
  }, [location.pathname]);

  const isActive = (path) => location.pathname === path;
  const linkClass = (path) => `border-b-2 py-2 transition-colors duration-200 font-semibold ${
    isActive(path)
      ? "border-amber-500 text-hunter-green"
      : "border-transparent text-cafe-noir hover:border-amber-400 hover:text-hunter-green"
  }`;
  const mobileLinkClass = (path) => `block py-2 transition-colors ${
    isActive(path)
      ? "font-semibold text-hunter-green"
      : "text-cafe-noir hover:text-hunter-green"
  }`;

  return (
    <header className="bg-[#e4d6bd] text-dark-green shadow-md">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between sm:h-20">
          {/* Logo */}
          <Link
            to="/"
            className="flex h-14 w-32 flex-shrink-0 items-center sm:h-16 sm:w-40"
            aria-label="BHOJEYORA home"
          >
            <img
              src="/Bhojeyora%20Vegetarian%20Logo.png"
              alt="BHOJEYORA — Pure Vegetarian Recipes"
              width="320"
              height="120"
              fetchPriority="high"
              className="h-full w-full object-contain"
            />
          </Link>

          {/* Navigation Links */}
          <nav aria-label="Primary navigation" className="hidden space-x-8 md:flex">
            <Link to="/" aria-current={isActive("/") ? "page" : undefined} className={linkClass("/")}>
              Home
            </Link>
            <Link to="/recipes" aria-current={isActive("/recipes") ? "page" : undefined} className={linkClass("/recipes")}>
              Recipes
            </Link>
            <Link to="/categories" aria-current={isActive("/categories") ? "page" : undefined} className={linkClass("/categories")}>
              Categories
            </Link>
            <Link to="/about" aria-current={isActive("/about") ? "page" : undefined} className={linkClass("/about")}>
              About
            </Link>
            <Link to="/contact" aria-current={isActive("/contact") ? "page" : undefined} className={linkClass("/contact")}>
              Contact
            </Link>
          </nav>

          {/* Mobile Menu Button */}
          <button
            type="button"
            className="rounded p-2 text-dark-green hover:text-hunter-green focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-hunter-green md:hidden"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-navigation"
            aria-label={mobileMenuOpen ? "Close navigation menu" : "Open navigation menu"}
          >
            <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
              {mobileMenuOpen ? (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 6l12 12M18 6L6 18" />
              ) : (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              )}
            </svg>
          </button>
        </div>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <nav id="mobile-navigation" aria-label="Mobile navigation" className="space-y-3 border-t border-dark-green/20 py-4 md:hidden">
            <Link to="/" aria-current={isActive("/") ? "page" : undefined} className={mobileLinkClass("/")}>
              Home
            </Link>
            <Link to="/recipes" aria-current={isActive("/recipes") ? "page" : undefined} className={mobileLinkClass("/recipes")}>
              Recipes
            </Link>
            <Link to="/categories" aria-current={isActive("/categories") ? "page" : undefined} className={mobileLinkClass("/categories")}>
              Categories
            </Link>
            <Link to="/about" aria-current={isActive("/about") ? "page" : undefined} className={mobileLinkClass("/about")}>
              About
            </Link>
            <Link to="/contact" aria-current={isActive("/contact") ? "page" : undefined} className={mobileLinkClass("/contact")}>
              Contact
            </Link>
          </nav>
        )}
      </div>
    </header>
  );
};

export default Navbar;
