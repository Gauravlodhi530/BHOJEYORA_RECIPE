import React from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import RecipeDetail from '../components/RecipeDetail';
import { recipes } from '../data/recipes';
import PageMeta from '../components/PageMeta';

const RecipeDetailPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const recipe = recipes.find(r => r.id === parseInt(id, 10));

  const handleBack = () => {
    navigate(-1);
  };

  if (!recipe) {
    return (
      <>
        <PageMeta title="Recipe not found" path="/404" noIndex />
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
      </>
    );
  }

  return (
    <>
      <PageMeta
        title={recipe.title}
        path={`/recipe/${recipe.id}`}
        description={recipe.description}
        image={recipe.image}
      />
      <RecipeDetail recipe={recipe} onBack={handleBack} />
    </>
  );
};

export default RecipeDetailPage;
