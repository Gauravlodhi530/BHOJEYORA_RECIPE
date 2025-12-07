import React from 'react';
import { useNavigate } from 'react-router-dom';
import { sampleRecipes } from '../data/recipes';

const Categories = () => {
  const navigate = useNavigate();

  const categories = [
    { name: 'Breakfast', emoji: '🥐', count: sampleRecipes.filter(r => r.category === 'Breakfast').length },
    { name: 'Lunch', emoji: '🥗', count: sampleRecipes.filter(r => r.category === 'Lunch').length },
    { name: 'Dinner', emoji: '🍽️', count: sampleRecipes.filter(r => r.category === 'Dinner').length },
    { name: 'Dessert', emoji: '🍰', count: sampleRecipes.filter(r => r.category === 'Dessert').length },
    { name: 'Vegetarian', emoji: '🥕', count: sampleRecipes.filter(r => r.tags?.includes('Vegetarian')).length },
    { name: 'Vegan', emoji: '🌱', count: sampleRecipes.filter(r => r.tags?.includes('Vegan')).length },
    { name: 'Quick & Easy', emoji: '⚡', count: sampleRecipes.filter(r => r.tags?.includes('Quick')).length },
    { name: 'Comfort Food', emoji: '🍲', count: sampleRecipes.filter(r => r.tags?.includes('Comfort Food')).length },
  ];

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
          {categories.map((category, index) => (
            <button
              key={index}
              onClick={() => handleCategoryClick(category.name)}
              className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 text-left group"
            >
              <div className="text-6xl mb-4 group-hover:scale-110 transition-transform duration-300">
                {category.emoji}
              </div>
              <h3 className="text-2xl font-bold text-cafe-noir mb-2 group-hover:text-hunter-green transition-colors">
                {category.name}
              </h3>
              <p className="text-gray-500">
                {category.count} {category.count === 1 ? 'recipe' : 'recipes'}
              </p>
            </button>
          ))}
        </div>

        {/* Featured Recipes by Category */}
        <div className="mt-20">
          <h2 className="text-4xl font-bold text-cafe-noir mb-12 text-center">
            Popular Categories
          </h2>
          <div className="grid md:grid-cols-2 gap-8">
            {categories.slice(0, 4).map((category, index) => {
              const categoryRecipes = sampleRecipes.filter(
                r => r.category === category.name || r.tags?.includes(category.name)
              ).slice(0, 3);

              return (
                <div key={index} className="bg-white rounded-2xl shadow-lg p-8">
                  <div className="flex items-center space-x-4 mb-6">
                    <span className="text-4xl">{category.emoji}</span>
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
                          <span className="text-2xl">{recipe.emoji}</span>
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

