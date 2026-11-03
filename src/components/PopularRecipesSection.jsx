import React from 'react';
import HomeCollectionSection from './HomeCollectionSection';
import { popularRecipes } from '../data/homeSections';

const PopularRecipesSection = () => (
  <HomeCollectionSection
    eyebrow="Browse the collection"
    title="Vegetarian recipe ideas"
    description="Explore vegetarian dishes from the collection, including Indian cooking and everyday meal ideas."
    items={popularRecipes}
    className="bg-white/50"
  />
);

export default PopularRecipesSection;
