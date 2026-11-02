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
import { sampleRecipes } from '../data/recipes';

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

  // Filter recipes based on category and search
  const filteredRecipes = sampleRecipes.filter(recipe => {
    const matchesCategory = activeCategory === 'All' || 
      recipe.category === activeCategory ||
      recipe.tags?.some(tag => tag.toLowerCase().includes(activeCategory.toLowerCase()));
    const matchesSearch = !searchTerm || 
      recipe.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      recipe.description.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <div className="min-h-screen bg-khaki">
      <Hero />
      <SearchBar onSearch={handleSearch} />
      <CategoryFilter 
        activeCategory={activeCategory} 
        onCategoryChange={handleCategoryChange} 
      />
      <RecipeGrid recipes={filteredRecipes} onRecipeClick={handleRecipeClick} />
      <PopularRecipesSection />
      <LatestRecipesSection />
      <PopularCategoriesSection />
      <EgglessBakingSection />
      <WorldVegetarianSection />
    </div>
  );
};

export default Home;
