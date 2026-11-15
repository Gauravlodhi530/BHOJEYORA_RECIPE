import React from 'react';
import ResponsiveImage from './ResponsiveImage';

const RecipeDetail = ({ recipe, onBack }) => {
  if (!recipe) return null;

  return (
    <div className="min-h-screen bg-khaki">
      <div className="mx-auto max-w-5xl px-4 py-8 sm:px-6 sm:py-12 lg:px-8">
        {/* Back Button */}
        <button
          onClick={onBack}
          className="mb-8 flex items-center text-cafe-noir hover:text-hunter-green transition-colors font-medium"
        >
          <svg className="w-5 h-5 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
          </svg>
          Back to Recipes
        </button>

        {/* Recipe Header */}
        <div className="bg-white rounded-3xl shadow-xl overflow-hidden mb-8">
          <div className="relative aspect-[4/3] bg-gradient-to-br from-raw-umber to-cafe-noir sm:aspect-video">
            <ResponsiveImage
              src={recipe.image}
              alt={recipe.title}
              loading="eager"
              fetchPriority="high"
              sizes="(min-width: 1024px) 960px, 100vw"
              className="h-full w-full object-cover"
            />
          </div>
          
          <div className="p-5 sm:p-8 md:p-12">
            <h1 className="mb-4 text-3xl font-bold text-cafe-noir sm:text-4xl md:text-5xl">
              {recipe.title}
            </h1>
            <p className="mb-6 text-base leading-relaxed text-gray-600 sm:text-xl">
              {recipe.description}
            </p>
            
            {/* Meta Info */}
            <div className="flex flex-wrap items-center gap-6 pb-6 border-b border-gray-200">
              <div className="flex items-center space-x-2 text-gray-600">
                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                <span className="text-lg">{recipe.time}</span>
              </div>
              <div className="flex items-center space-x-2 text-gray-600">
                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
                </svg>
                <span className="text-lg">{recipe.servings}</span>
              </div>
            </div>
          </div>
        </div>

        {/* Ingredients and Instructions */}
        <div className="grid gap-5 sm:gap-8 md:grid-cols-2">
          {/* Ingredients */}
          <div className="rounded-2xl bg-white p-5 shadow-lg sm:p-8">
            <h2 className="mb-5 text-2xl font-bold text-cafe-noir sm:mb-6 sm:text-3xl">Ingredients</h2>
            <ul className="space-y-4">
              {recipe.ingredients?.map((ingredient, index) => (
                <li key={index} className="flex items-start space-x-3">
                  <span className="text-hunter-green mt-1">•</span>
                  <span className="min-w-0 break-words text-base text-gray-700 sm:text-lg">{ingredient}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Instructions */}
          <div className="rounded-2xl bg-white p-5 shadow-lg sm:p-8">
            <h2 className="mb-5 text-2xl font-bold text-cafe-noir sm:mb-6 sm:text-3xl">Instructions</h2>
            <ol className="space-y-6">
              {recipe.instructions?.map((instruction, index) => (
                <li key={index} className="flex items-start space-x-4">
                  <span className="flex-shrink-0 w-8 h-8 bg-hunter-green text-white rounded-full flex items-center justify-center font-bold">
                    {index + 1}
                  </span>
                  <span className="min-w-0 break-words pt-1 text-base leading-relaxed text-gray-700 sm:text-lg">
                    {instruction}
                  </span>
                </li>
              ))}
            </ol>
          </div>
        </div>

        {recipe.tips?.length > 0 && (
          <section className="mt-5 rounded-2xl bg-white p-5 shadow-lg sm:mt-8 sm:p-8">
            <h2 className="mb-5 text-2xl font-bold text-cafe-noir sm:text-3xl">Cooking Tips</h2>
            <ul className="space-y-3">
              {recipe.tips.map((tip, index) => (
                <li key={index} className="flex items-start space-x-3">
                  <span className="mt-1 text-hunter-green">•</span>
                  <span className="text-base leading-relaxed text-gray-700 sm:text-lg">{tip}</span>
                </li>
              ))}
            </ul>
          </section>
        )}
      </div>
    </div>
  );
};

export default RecipeDetail;
