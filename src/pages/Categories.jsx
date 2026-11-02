import React from 'react';
import { useNavigate } from 'react-router-dom';
import { sampleRecipes } from '../data/recipes';
import { recipeCategories } from '../data/homeSections';

const Categories = () => {
  const navigate = useNavigate();

  const categories = recipeCategories.map((category) => ({
    ...category,
    count: sampleRecipes.filter((recipe) =>
      recipe.category === category.name || recipe.tags?.includes(category.name)
    ).length,
  }));

  const handleCategoryClick = (categoryName) => {
    navigate('/recipes', { state: { category: categoryName } });
  };

  return (
    <div className="min-h-screen bg-khaki py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Page Header */}
        <div className="text-center mb-16">
          <h1 className="text-5xl md:text-6xl font-bold text-cafe-noir mb-4">
            Recipe Categories
          </h1>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Browse recipes by category. Find exactly what you're looking for!
          </p>
        </div>

        {/* Categories Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {categories.map((category) => (
            <button
              key={category.name}
              onClick={() => handleCategoryClick(category.name)}
              className="bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 text-left group"
            >
              <img src={category.image} alt={category.name} loading="lazy" className="h-44 w-full object-cover" />
              <div className="p-6">
                <h3 className="text-2xl font-bold text-cafe-noir mb-2 group-hover:text-hunter-green transition-colors">
                  {category.name}
                </h3>
                <p className="text-gray-500">
                  {category.count} {category.count === 1 ? 'recipe' : 'recipes'}
                </p>
              </div>
            </button>
          ))}
        </div>

        {/* Featured Recipes by Category */}
        <div className="mt-20">
          <h2 className="text-4xl font-bold text-cafe-noir mb-12 text-center">
            Popular Categories
          </h2>
          <div className="grid md:grid-cols-2 gap-8">
            {categories.slice(0, 4).map((category) => {
              const categoryRecipes = sampleRecipes.filter(
                r => r.category === category.name || r.tags?.includes(category.name)
              ).slice(0, 3);

              return (
                <div key={category.name} className="bg-white rounded-2xl shadow-lg p-8">
                  <div className="flex items-center space-x-4 mb-6">
                    <img src={category.image} alt="" className="h-16 w-16 rounded-full object-cover" />
                    <div>
                      <h3 className="text-2xl font-bold text-cafe-noir">{category.name}</h3>
                      <p className="text-gray-500">{category.count} recipes</p>
                    </div>
                  </div>
                  <div className="space-y-3">
                    {categoryRecipes.map((recipe) => (
                      <button
                        key={recipe.id}
                        onClick={() => navigate(`/recipe/${recipe.id}`)}
                        className="w-full text-left p-4 rounded-lg hover:bg-khaki transition-colors group"
                      >
                        <div className="flex items-center space-x-3">
                          <img src={recipe.image} alt="" className="h-12 w-12 rounded-lg object-cover" />
                          <div className="flex-1">
                            <h4 className="font-semibold text-cafe-noir group-hover:text-hunter-green transition-colors">
                              {recipe.title}
                            </h4>
                            <p className="text-sm text-gray-500">{recipe.time}</p>
                          </div>
                          <svg className="w-5 h-5 text-gray-400 group-hover:text-hunter-green transition-colors" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                          </svg>
                        </div>
                      </button>
                    ))}
                  </div>
                  <button
                    onClick={() => handleCategoryClick(category.name)}
                    className="mt-6 w-full py-3 bg-hunter-green hover:bg-dark-green text-white rounded-lg font-semibold transition-colors"
                  >
                    View All {category.name} Recipes
                  </button>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Categories;
