import React from 'react';
import HomeCollectionSection from './HomeCollectionSection';
import { popularRecipes } from '../data/homeSections';

const PopularRecipesSection = () => (
  <HomeCollectionSection
    eyebrow="Reader favorites"
    title="Popular recipes"
    description="These are the most popular recipes from this Indian food collection: regularly made, rated, and loved by readers. Simple, reliable, and flavorful, they are the recipes people come back to again and again."
    items={popularRecipes}
    className="bg-white/50"
  />
);

export default PopularRecipesSection;
