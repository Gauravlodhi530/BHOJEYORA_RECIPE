import { absoluteUrl, SITE_NAME } from '../config/site';
import { getImageUrl } from './imageUrl';

const parseDuration = (duration) => {
  if (!duration) return undefined;

  const hours = Number(duration.match(/(\d+(?:\.\d+)?)\s*(?:h|hr|hrs|hours?)/i)?.[1] || 0);
  const minutes = Number(duration.match(/(\d+(?:\.\d+)?)\s*(?:m|min|mins|minutes?)/i)?.[1] || 0);
  if (!hours && !minutes) return undefined;

  const wholeHours = Math.floor(hours + minutes / 60);
  const remainingMinutes = Math.round((hours + minutes / 60 - wholeHours) * 60);
  return `PT${wholeHours ? `${wholeHours}H` : ''}${remainingMinutes ? `${remainingMinutes}M` : ''}`;
};

const hasRecipeDetails = (recipe) =>
  Boolean(
    recipe?.title
    && recipe.description
    && recipe.image
    && Array.isArray(recipe.ingredients)
    && recipe.ingredients.length
    && Array.isArray(recipe.instructions)
    && recipe.instructions.length,
  );

export const createRecipeStructuredData = (recipe, canonicalUrl) => {
  if (!hasRecipeDetails(recipe)) return null;

  return {
    '@context': 'https://schema.org',
    '@type': 'Recipe',
    '@id': `${canonicalUrl}#recipe`,
    name: recipe.title,
    description: recipe.description,
    image: [getImageUrl(recipe.image, 1200)],
    ...(parseDuration(recipe.time) ? { totalTime: parseDuration(recipe.time) } : {}),
    ...(recipe.servings ? { recipeYield: String(recipe.servings) } : {}),
    recipeIngredient: recipe.ingredients,
    recipeInstructions: recipe.instructions.map((text) => ({
      '@type': 'HowToStep',
      text,
    })),
    ...(recipe.category ? { recipeCategory: recipe.category } : {}),
    suitableForDiet: 'https://schema.org/VegetarianDiet',
    ...(
      recipe.seoKeyword || recipe.tags?.length
        ? { keywords: [recipe.seoKeyword, ...(recipe.tags || [])].filter(Boolean).join(', ') }
        : {}
    ),
    ...(recipe.tips?.length ? { recipeTips: recipe.tips } : {}),
    isPartOf: {
      '@type': 'WebSite',
      name: SITE_NAME,
      url: absoluteUrl('/'),
    },
    mainEntityOfPage: canonicalUrl,
  };
};
