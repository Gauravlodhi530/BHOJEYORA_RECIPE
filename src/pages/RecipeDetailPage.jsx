import React from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import RecipeDetail from '../components/RecipeDetail';
import { sampleRecipes } from '../data/recipes';

const RecipeDetailPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const recipe = sampleRecipes.find(r => r.id === parseInt(id));

  const handleBack = () => {
    navigate(-1);
  };

  if (!recipe) {
    return (
      <div className="min-h-screen bg-khaki flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-4xl font-bold text-cafe-noir mb-4">Recipe Not Found</h1>
          <button
            onClick={() => navigate('/')}
            className="px-6 py-3 bg-hunter-green text-white rounded-lg hover:bg-dark-green transition-colors"
          >
            Go Home
          </button>
        </div>
      </div>
    );
  }

  return <RecipeDetail recipe={recipe} onBack={handleBack} />;
};

export default RecipeDetailPage;

