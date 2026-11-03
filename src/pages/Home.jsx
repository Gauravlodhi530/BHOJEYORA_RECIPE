import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Hero from '../components/Hero';
import SearchBar from '../components/SearchBar';
import CategoryFilter from '../components/CategoryFilter';
import RecipeGrid from '../components/RecipeGrid';
import PopularRecipesSection from '../components/PopularRecipesSection';
import LatestRecipesSection from '../components/LatestRecipesSection';
import PopularCategoriesSection from '../components/PopularCategoriesSection';
import EgglessBakingSection from '../components/EgglessBakingSection';
import WorldVegetarianSection from '../components/WorldVegetarianSection';
import { recipes } from '../data/recipes';
import PageMeta from '../components/PageMeta';

const Home = () => {
  const navigate = useNavigate();
  const [activeCategory, setActiveCategory] = useState('All');
  const [searchTerm, setSearchTerm] = useState('');

  const handleSearch = (term) => {
    setSearchTerm(term);
  };

  const handleCategoryChange = (category) => {
    setActiveCategory(category);
  };

  const handleRecipeClick = (recipe) => {
    navigate(`/recipe/${recipe.id}`);
  };

  const filteredRecipes = recipes.filter((recipe) => {
    const matchesCategory =
      activeCategory === 'All' ||
      recipe.category === activeCategory ||
      recipe.tags?.some((tag) => tag.toLowerCase().includes(activeCategory.toLowerCase()));
    const matchesSearch =
      !searchTerm ||
      recipe.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      recipe.description.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <div className="min-h-screen bg-khaki">
      <PageMeta
        title="Vegetarian Recipes"
        path="/"
        description="Explore vegetarian recipe ideas, Indian cooking, global flavors, and eggless baking at BHOJEYORA."
      />
      <Hero />
      <SearchBar onSearch={handleSearch} />
      <CategoryFilter
        activeCategory={activeCategory}
        onCategoryChange={handleCategoryChange}
      />
      {filteredRecipes.length > 0 ? (
        <RecipeGrid recipes={filteredRecipes} onRecipeClick={handleRecipeClick} />
      ) : (
        <p className="mx-auto max-w-3xl px-4 py-10 text-center text-gray-700" role="status">
          No recipes match those filters. Try another category or search.
        </p>
      )}
      <PopularRecipesSection />
      <LatestRecipesSection />
      <PopularCategoriesSection />
      <EgglessBakingSection />
      <WorldVegetarianSection />
    </div>
  );
};

export default Home;
