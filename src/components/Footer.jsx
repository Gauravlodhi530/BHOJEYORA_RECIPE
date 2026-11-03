import React from 'react';
import { Link } from 'react-router-dom';

const Footer = () => (
  <footer className="mt-20 border-t-4 border-amber-400 bg-dark-green text-khaki">
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
      <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
        <div className="space-y-4">
          <Link
            to="/"
            className="inline-flex h-16 w-40 items-center justify-center rounded-lg bg-[#f7f4e8]"
            aria-label="BHOJEYORA home"
          >
            <img
              src="/Bhojeyora%20Vegetarian%20Logo.png"
              alt="BHOJEYORA — Pure Vegetarian Recipes"
              width="320"
              height="120"
              loading="lazy"
              className="h-full w-full object-contain"
            />
          </Link>
          <p className="text-khaki/80">
            Vegetarian cooking ideas, Indian food, global flavors, and eggless baking.
          </p>
        </div>

        <nav aria-label="Quick links">
          <h2 className="mb-4 text-lg font-semibold">Explore</h2>
          <ul className="space-y-2 text-khaki/80">
            <li><Link to="/" className="hover:text-white">Home</Link></li>
            <li><Link to="/recipes" className="hover:text-white">Recipes</Link></li>
            <li><Link to="/categories" className="hover:text-white">Categories</Link></li>
            <li><Link to="/about" className="hover:text-white">About</Link></li>
            <li><Link to="/contact" className="hover:text-white">Contact</Link></li>
          </ul>
        </nav>

        <nav aria-label="Site information">
          <h2 className="mb-4 text-lg font-semibold">Site information</h2>
          <ul className="space-y-2 text-khaki/80">
            <li><Link to="/privacy-policy" className="hover:text-white">Privacy Policy</Link></li>
            <li><Link to="/cookies-and-consent" className="hover:text-white">Cookies &amp; Consent</Link></li>
            <li><Link to="/terms-and-conditions" className="hover:text-white">Terms &amp; Conditions</Link></li>
            <li><Link to="/disclaimer" className="hover:text-white">Disclaimer</Link></li>
            <li><Link to="/editorial-policy" className="hover:text-white">Editorial Policy</Link></li>
            <li><Link to="/accessibility" className="hover:text-white">Accessibility</Link></li>
            <li><Link to="/press-media" className="hover:text-white">Press &amp; Media</Link></li>
          </ul>
        </nav>

        <div>
          <h2 className="mb-4 text-lg font-semibold">Recipe collections</h2>
          <p className="leading-relaxed text-khaki/80">
            Recipe details and image permissions should be reviewed before publication.
          </p>
        </div>
      </div>

      <div className="mt-8 border-t border-khaki/20 pt-8 text-center text-khaki/70">
        <p>&copy; {new Date().getFullYear()} BHOJEYORA.</p>
      </div>
    </div>
  </footer>
);

export default Footer;
