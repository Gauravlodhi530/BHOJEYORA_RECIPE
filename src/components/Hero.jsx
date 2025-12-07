import React from 'react';
import { Link } from 'react-router-dom';

const Hero = () => {
  return (
    <section className="relative bg-gradient-to-br from-hunter-green to-dark-green text-khaki py-20 md:py-32 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          {/* Content */}
          <div className="space-y-6">
            <h2 className="text-4xl md:text-5xl font-bold leading-tight">
              Featured Recipe
            </h2>
            <h3 className="text-3xl md:text-4xl font-semibold text-khaki">
              Mediterranean Quinoa Bowl
            </h3>
            <p className="text-lg text-khaki/90 leading-relaxed">
              A vibrant, healthy bowl packed with fresh vegetables, protein-rich quinoa, 
              and a zesty lemon-herb dressing. Perfect for a nutritious lunch or dinner.
            </p>
            <div className="flex items-center space-x-4 text-khaki/80">
              <span className="flex items-center">
                <svg className="w-5 h-5 mr-1" fill="currentColor" viewBox="0 0 20 20">
                  <path d="M10 18a8 8 0 100-16 8 8 0 000 16zM9.555 7.168A1 1 0 008 8v4a1 1 0 001.555.832l3-2a1 1 0 000-1.664l-3-2z" />
                </svg>
                30 min
              </span>
              <span className="flex items-center">
                <svg className="w-5 h-5 mr-1" fill="currentColor" viewBox="0 0 20 20">
                  <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                </svg>
                4.8
              </span>
            </div>
            <Link 
              to="/recipe/1"
              className="inline-block bg-raw-umber hover:bg-cafe-noir text-white px-8 py-4 rounded-full font-semibold text-lg transition-all duration-200 shadow-lg hover:shadow-xl transform hover:-translate-y-1"
            >
              View Recipe
            </Link>
          </div>
          
          {/* Hero Image Placeholder */}
          <div className="relative">
            <div className="aspect-square rounded-3xl overflow-hidden shadow-2xl bg-gradient-to-br from-raw-umber to-cafe-noir">
              <div className="w-full h-full flex items-center justify-center text-khaki text-6xl">
                🍲
              </div>
            </div>
            <div className="absolute -bottom-4 -right-4 w-32 h-32 bg-hunter-green rounded-full opacity-20 blur-2xl"></div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;

