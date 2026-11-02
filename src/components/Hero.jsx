import React from 'react';
import { Link } from 'react-router-dom';
import { sampleRecipes } from '../data/recipes';

const Hero = () => {
  return (
    <section className="relative bg-hunter-green text-khaki py-10 md:py-20 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div className="space-y-6">
            <p className="font-semibold uppercase tracking-widest text-khaki/75">
              Truly 100% vegetarian recipes
            </p>
            <h2 className="text-4xl md:text-5xl font-bold leading-tight">
              Indian &amp; global recipes, made with care
            </h2>
            <p className="text-lg text-khaki/90 leading-relaxed">
              Discover authentic vegetarian recipes rooted in tradition, wholesome global dishes, and eggless baking. Every recipe is tested in the kitchen and shared with clear, step-by-step guidance to make cooking feel simple and rewarding.
            </p>
            <p className="text-khaki/80">
              Tried, trusted, and always vegetarian — recipes you can rely on.
            </p>
            <Link 
              to="/recipes"
              className="inline-block bg-raw-umber hover:bg-cafe-noir text-white px-8 py-4 rounded-full font-semibold text-lg transition-all duration-200 shadow-lg hover:shadow-xl transform hover:-translate-y-1"
            >
              Browse Recipe Index
            </Link>
          </div>
          
          <div className="relative">
            <div className="w-[40vw] h-[70vh] rounded-3xl overflow-hidden shadow-2xl bg-gradient-to-br from-raw-umber to-cafe-noir">
              <img
                src={sampleRecipes[0].image}
                alt={sampleRecipes[0].title}
                className="h-full w-full object-cover"
              />
            </div>
            <div className="absolute -bottom-4 -right-4 w-32 h-32 bg-hunter-green rounded-full opacity-20 blur-2xl"></div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
