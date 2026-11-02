import React from 'react';
import HomeCollectionSection from './HomeCollectionSection';
import { popularCategories } from '../data/homeSections';

const PopularCategoriesSection = () => (
  <HomeCollectionSection
    eyebrow="Find your next favorite"
    title="Popular categories"
    description="Browse much-loved collections, from everyday dals and sabzis to festive sweets, snacks, and Indian food classics. Find a dish for healthy meals, celebrations, or quick weeknight dinners."
    items={popularCategories}
    className="bg-white/50"
  />
);

export default PopularCategoriesSection;
