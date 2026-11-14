import React from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import RecipeDetail from '../components/RecipeDetail';
import { recipes } from '../data/recipes';

const RecipeDetailPage = () => {
  const { slug, id } = useParams();
  const navigate = useNavigate();
  const recipe = recipes.find((r) => r.slug === slug || r.id === parseInt(id, 10));

  const handleBack = () => {
    navigate(-1);
  };

  if (!recipe) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-khaki px-4">
        <div className="text-center">
          <h1 className="mb-4 text-3xl font-bold text-cafe-noir sm:text-4xl">Recipe not found</h1>
          <button
            type="button"
            onClick={() => navigate('/recipes')}
            className="rounded-lg bg-hunter-green px-6 py-3 text-white transition-colors hover:bg-dark-green"
          >
            Browse recipes
          </button>
        </div>
      </div>
    );
  }

  return <RecipeDetail recipe={recipe} onBack={handleBack} />;
};

export default RecipeDetailPage;
