import { absoluteUrl, SITE_NAME } from '../config/site';

const hasRecipeDetails = (recipe) =>
  recipe &&
  recipe.description &&
  recipe.image &&
  recipe.prepTime &&
  recipe.cookTime &&
  recipe.totalTime &&
  recipe.servings &&
  Array.isArray(recipe.ingredients) &&
  recipe.ingredients.length > 0 &&
  Array.isArray(recipe.instructions) &&
  recipe.instructions.length > 0;

export const createRecipeStructuredData = (recipe) => {
  if (!hasRecipeDetails(recipe)) return null;

  return {
    '@context': 'https://schema.org',
    '@type': 'Recipe',
    name: recipe.title,
    description: recipe.description,
    image: [recipe.image],
    prepTime: recipe.prepTime,
    cookTime: recipe.cookTime,
    totalTime: recipe.totalTime,
    recipeYield: String(recipe.servings),
    recipeIngredient: recipe.ingredients,
    recipeInstructions: recipe.instructions.map((text) => ({
      '@type': 'HowToStep',
      text,
    })),
    ...(recipe.cuisine ? { recipeCuisine: recipe.cuisine } : {}),
    ...(recipe.category ? { recipeCategory: recipe.category } : {}),
    suitableForDiet: 'https://schema.org/VegetarianDiet',
    ...(recipe.eggless ? { keywords: 'eggless' } : {}),
    isPartOf: {
      '@type': 'WebSite',
      name: SITE_NAME,
      url: absoluteUrl('/'),
    },
  };
};
