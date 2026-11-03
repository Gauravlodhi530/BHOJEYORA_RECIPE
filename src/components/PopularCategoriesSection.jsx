import React from 'react';
import HomeCollectionSection from './HomeCollectionSection';
import { popularCategories } from '../data/homeSections';

const PopularCategoriesSection = () => (
  <HomeCollectionSection
    eyebrow="Explore by interest"
    title="Recipe categories"
    description="Browse the site's food categories to find ideas that suit the kind of meal you want to make."
    items={popularCategories}
    className="bg-white/50"
  />
);

export default PopularCategoriesSection;
