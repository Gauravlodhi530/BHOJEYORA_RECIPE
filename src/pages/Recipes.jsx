import React, { useState, useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import SearchBar from '../components/SearchBar';
import CategoryFilter from '../components/CategoryFilter';
import RecipeGrid from '../components/RecipeGrid';
import { recipes } from '../data/recipes';
import PageMeta from '../components/PageMeta';

const Recipes = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const [activeCategory, setActiveCategory] = useState('All');
  const [searchTerm, setSearchTerm] = useState('');

  // Check if category was passed from Categories page
  useEffect(() => {
    if (location.state?.category) {
      setActiveCategory(location.state.category);
    }
  }, [location.state]);

  const handleSearch = (term) => {
    setSearchTerm(term);
  };

  const handleCategoryChange = (category) => {
    setActiveCategory(category);
  };

  const handleRecipeClick = (recipe) => {
    navigate(`/recipe/${recipe.id}`);
  };

  // Filter recipes based on category and search
  const filteredRecipes = recipes.filter(recipe => {
    const matchesCategory = activeCategory === 'All' || 
      recipe.category === activeCategory ||
      recipe.tags?.some(tag => tag.toLowerCase().includes(activeCategory.toLowerCase()));
    const matchesSearch = !searchTerm || 
      recipe.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      recipe.description.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <div className="min-h-screen bg-khaki py-12">
      <PageMeta
        title="All Recipes"
        path="/recipes"
        description="Browse and filter BHOJEYORA's vegetarian recipes."
      />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Page Header */}
        <div className="text-center mb-12">
          <h1 className="mb-4 text-4xl font-bold text-cafe-noir sm:text-5xl md:text-6xl">
            All Recipes
          </h1>
          <p className="mx-auto max-w-2xl text-base text-gray-600 sm:text-xl">
            Discover our collection of delicious recipes from around the world. 
            Find your next favorite dish!
          </p>
        </div>

        {/* Search Bar */}
        <div className="mb-8">
          <SearchBar onSearch={handleSearch} />
        </div>

        {/* Category Filter */}
        <CategoryFilter 
          activeCategory={activeCategory} 
          onCategoryChange={handleCategoryChange} 
        />

        {/* Recipe Count */}
        <div className="text-center mb-8">
          <p className="text-gray-600">
            Showing <span className="font-semibold text-cafe-noir">{filteredRecipes.length}</span> recipes
          </p>
        </div>

        {/* Recipe Grid */}
        {filteredRecipes.length > 0 ? (
          <RecipeGrid recipes={filteredRecipes} onRecipeClick={handleRecipeClick} />
        ) : (
          <div className="text-center py-16">
            <p className="text-2xl text-gray-500 mb-4">No recipes found</p>
            <p className="text-gray-400">Try adjusting your search or filter criteria</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default Recipes;
