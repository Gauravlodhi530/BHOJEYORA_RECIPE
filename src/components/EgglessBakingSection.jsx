import React from 'react';
import HomeCollectionSection from './HomeCollectionSection';
import { egglessBakingRecipes } from '../data/homeSections';

const EgglessBakingSection = () => (
  <HomeCollectionSection
    eyebrow="Bake without eggs"
    title="Eggless baking"
    description="Discover evergreen vegetarian baking favorites, from cakes and cookies to breads and pastries. These recipes are made for bakers looking for rich texture and flavor without eggs."
    items={egglessBakingRecipes}
  />
);

export default EgglessBakingSection;
