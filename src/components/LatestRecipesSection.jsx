import React from 'react';
import { latestFeaturedCollections, latestCategoryPills } from '../data/homeSections';
import ResponsiveImage from './ResponsiveImage';

const LatestRecipesSection = () => (
  <section className="bg-[#f3f2f0] py-10 md:py-14">
    <div className="mx-auto max-w-[1200px] px-3 sm:px-5">
       <div className="mb-9 text-center">
        <p className="font-semibold uppercase tracking-[0.2em] text-hunter-green">
          Browse the collection
        </p>
        <h2 className="mt-2 text-3xl font-bold text-cafe-noir md:text-4xl">More recipe inspiration</h2>
        <p className="mx-auto mt-3 max-w-2xl text-gray-600">
          Explore more vegetarian dishes and cooking themes from BHOJEYORA.
        </p>
      </div>
      <div className="grid grid-cols-2 gap-4 md:gap-5 lg:grid-cols-4">
        {latestFeaturedCollections.map((item) => (
          <article key={item.label} className="group relative overflow-hidden rounded-none bg-white shadow-sm">
            <div className="relative aspect-[4/5] overflow-hidden bg-[#e6e1db]">
              <ResponsiveImage
                src={item.image}
                alt={item.alt}
                sizes="(min-width: 1024px) 25vw, 50vw"
                className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/15 via-transparent to-transparent" />
              <div className="absolute inset-x-2 bottom-2 flex justify-center sm:inset-x-5 sm:bottom-3">
                <span className="border border-[#d4b36b] bg-[#efc66d] px-2 py-2 text-center text-[9px] font-bold uppercase tracking-[0.1em] text-[#3a2a1d] shadow-sm sm:px-5 sm:text-[11px] sm:tracking-[0.18em]">
                  {item.label}
                </span>
              </div>
            </div>
          </article>
        ))}
      </div>

      <div className="mt-8 grid grid-cols-3 gap-x-3 gap-y-6 sm:grid-cols-5 lg:grid-cols-9">
        {latestCategoryPills.map((category) => (
          <div key={category.name} className="flex flex-col items-center text-center">
            <div className="h-20 w-20 overflow-hidden rounded-full border-2 border-white bg-white shadow-md transition-transform duration-300 hover:scale-105 sm:h-24 sm:w-24">
              <ResponsiveImage
                src={category.image}
                alt={category.name}
                sizes="96px"
                className="h-full w-full object-cover"
              />
            </div>
            <div className="mt-2 max-w-[100px] text-[10px] font-extrabold uppercase leading-tight tracking-[0.04em] text-[#3d2a1f] sm:max-w-[120px] sm:text-[11px] lg:text-[10px]">
              {category.name}
            </div>
          </div>
        ))}
      </div>
    </div>
  </section>
);

export default LatestRecipesSection;
