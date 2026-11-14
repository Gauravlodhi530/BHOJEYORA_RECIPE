import React from 'react';
import { Link } from 'react-router-dom';
import { recipes } from '../data/recipes';
import ResponsiveImage from './ResponsiveImage';

const Hero = () => {
  return (
    <section className="relative overflow-hidden bg-hunter-green py-8 text-khaki sm:py-10 md:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-8 md:grid-cols-2 md:gap-12">
          <div className="space-y-5 sm:space-y-6">
            <p className="font-semibold uppercase tracking-widest text-khaki/75">
              Truly 100% vegetarian recipes
            </p>
            <h1 className="text-3xl font-bold leading-tight sm:text-4xl md:text-5xl">
              Indian &amp; global recipes, made with care
            </h1>
            <p className="text-base leading-relaxed text-khaki/90 sm:text-lg">
              Discover vegetarian recipes rooted in tradition, wholesome global dishes, and eggless baking, with clear, step-by-step guidance to make cooking feel simple and rewarding.
            </p>
            <Link
              to="/recipes"
              className="inline-block rounded-full bg-raw-umber px-6 py-3 text-base font-semibold text-white shadow-lg transition-all duration-200 hover:-translate-y-1 hover:bg-cafe-noir hover:shadow-xl sm:px-8 sm:py-4 sm:text-lg"
            >
              Browse Recipe Index
            </Link>
          </div>

          <div className="relative">
            <div className="aspect-[4/3] overflow-hidden rounded-2xl bg-gradient-to-br from-raw-umber to-cafe-noir shadow-2xl sm:rounded-3xl md:aspect-auto md:h-[60vh] md:min-h-96">
              {recipes[0] && (
                <ResponsiveImage
                  src={recipes[0].image}
                  alt={recipes[0].title}
                  fetchPriority="high"
                  loading="eager"
                  sizes="(min-width: 768px) 50vw, 100vw"
                  className="h-full w-full object-cover"
                />
              )}
            </div>
            <div className="absolute -bottom-4 -right-4 h-32 w-32 rounded-full bg-hunter-green opacity-20 blur-2xl" />
          </div>
        </div>
      </div>
      </section>
  );
};

export default Hero;
