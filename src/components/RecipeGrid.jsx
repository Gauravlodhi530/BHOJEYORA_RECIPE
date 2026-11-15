import React from 'react';
import RecipeCard from './RecipeCard';

const RecipeGrid = React.memo(({ recipes, onRecipeClick }) => {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {recipes.map((recipe, index) => (
          <RecipeCard
            key={recipe.id || index}
            recipe={recipe}
            onRecipeClick={onRecipeClick}
          />
        ))}
      </div>
    </div>
  );
});

export default RecipeGrid;
