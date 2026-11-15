import React from 'react';
import ResponsiveImage from './ResponsiveImage';

const RecipeCard = React.memo(({ recipe, onRecipeClick }) => {
  return (
    <button
      type="button"
      onClick={() => onRecipeClick(recipe)}
      className="block w-full transform overflow-hidden rounded-2xl bg-white text-left shadow-lg transition-all duration-300 hover:-translate-y-2 hover:shadow-2xl group"
    >
      <div className="relative h-52 overflow-hidden bg-gradient-to-br from-raw-umber to-cafe-noir sm:h-64">
        <ResponsiveImage
          src={recipe.image}
          alt={recipe.title}
          sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
          className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-110"
        />
      </div>
      
      {/* Recipe Content */}
      <div className="space-y-3 p-4 sm:space-y-4 sm:p-6">
        <h3 className="text-xl font-bold text-cafe-noir transition-colors group-hover:text-hunter-green sm:text-2xl">
          {recipe.title}
        </h3>
        <p className="text-gray-600 line-clamp-2">
          {recipe.description}
        </p>
        
        {/* Meta Info */}
        <div className="flex items-center justify-between text-sm text-gray-500">
          <div className="flex items-center space-x-4">
            <span className="flex items-center">
              <svg className="w-4 h-4 mr-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              {recipe.time}
            </span>
            <span className="flex items-center">
              <svg className="w-4 h-4 mr-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
              </svg>
              {recipe.servings}
            </span>
          </div>
        </div>
        
        {/* Tags */}
        <div className="flex flex-wrap gap-2 pt-2">
          {recipe.tags?.slice(0, 3).map((tag, index) => (
            <span
              key={index}
              className="px-3 py-1 bg-khaki text-cafe-noir rounded-full text-xs font-medium"
            >
              {tag}
            </span>
          ))}
        </div>
      </div>
    </button>
  );
});

export default RecipeCard;
