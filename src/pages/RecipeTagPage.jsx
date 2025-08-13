import React, { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { fetchRecipes } from '../app/slices/recipesSlice';
import { useParams, Link } from 'react-router-dom';

export const RecipeTagPage = () => {
  const dispatch = useDispatch();
  const { tag } = useParams(); // "Cookies", "Healthy", etc.
  const { recipes, status, error } = useSelector((state) => state.recipes);

  useEffect(() => {
    dispatch(fetchRecipes());
  }, [dispatch]);

  if (status === 'loading') return <p className="text-center py-8">Loading...</p>;
  if (status === 'failed') return <p className="text-center text-red-500">Error: {error}</p>;

  // Filter recipes by tag (case-insensitive)
  const filteredRecipes = recipes.filter((recipe) =>
    recipe.tags?.map((t) => t.toLowerCase()).includes(tag.toLowerCase())
  );

  return (
    <div className="container mx-auto md:px-36 px-4 md:py-10 py-4">
      <h2 className="text-3xl font-bold mb-6 capitalize">#{tag} Recipes</h2>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredRecipes.length === 0 && (
          <p className="col-span-full text-gray-500 text-center">
            No recipes found for tag "{tag}"
          </p>
        )}
        {filteredRecipes.map((recipe) => (
          <div key={recipe.id} className="bg-white rounded-lg shadow-sm overflow-hidden">
            <img src={recipe.image} alt={recipe.name} className="w-full h-48 object-cover" />
            <div className="p-4">
              <h3 className="font-semibold text-lg">{recipe.name}</h3>
              <p className="text-sm text-gray-600">
                {recipe.difficulty} • {recipe.cookTimeMinutes} min
              </p>
              <Link
                to={`/recipes/${recipe.id}`}
                className="text-primary mt-2 inline-block text-sm"
              >
                View Recipe <i className="ri-arrow-right-line"></i>
              </Link>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
