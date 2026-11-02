import React from 'react';
import HomeCollectionSection from './HomeCollectionSection';
import { worldVegetarianRecipes } from '../data/homeSections';

const WorldVegetarianSection = () => (
  <HomeCollectionSection
    eyebrow="Explore global flavors"
    title="World vegetarian recipes"
    description="Take a break from Indian cooking with easy, well-tested, reader-approved recipes from around the world, including pasta, soups, fusion dishes, and wholesome sides."
    items={worldVegetarianRecipes}
    className="bg-raw-umber/10"
  />
);

export default WorldVegetarianSection;
