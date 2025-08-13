// components/FeaturedRecipesPage.js
import React, { useEffect,useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { fetchRecipes } from '../app/slices/recipesSlice';
import { saveRecipe } from '../app/slices/savedRecipesSlice';

import { Link } from 'react-router-dom';
import { EmptyState } from './EmptyState';
import { Pagination } from './Pagination';
import { SkeletonLoader } from './SkeletonLoader';

const PAGE_SIZE = 9;

const FeaturedRecipesPage = () => {
  const dispatch = useDispatch();
  const { recipes, listStatus: status, listError: error, filters } = useSelector((state) => state.recipes);

  const recipeDetail = useSelector((state) => state.recipes.recipeDetail);
  const isSaved = useSelector((state) =>
        state.savedRecipes.items.some((item) => item.id === recipes?.id)
);

    // --- New PAGE state ---
  const [currentPage, setCurrentPage] = useState(1);

  useEffect(() => {
      setCurrentPage(1);
      dispatch(fetchRecipes(filters));
  }, [dispatch, filters]);

if(status === 'loading') {
  return (
    <div className="md:w-3/4 lg:w-4/5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
    {[...Array(PAGE_SIZE)].map((_, i) => (
      <SkeletonLoader key={i} />
    ))}
    </div>
  );
}

  if (status === 'failed') return <p>Error: {error}</p>;

  // Pagination logic:
  const totalItems = recipes.length;
  const totalPages = Math.ceil(totalItems / PAGE_SIZE);
  const pagedRecipes = recipes.slice((currentPage - 1) * PAGE_SIZE, currentPage * PAGE_SIZE);




  return (
    <div className="md:w-3/4 lg:w-4/5">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between mb-6">
        <h2 className="text-2xl font-semibold text-gray-800 mb-4 sm:mb-0">Popular Recipes</h2>
     
      </div>
     {pagedRecipes.length === 0 ? (
        <EmptyState />
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {pagedRecipes.map((recipe) => (
            <div key={recipe.id} className="bg-white rounded-lg shadow-sm overflow-hidden recipe-card transition duration-300">
              <div className="relative h-48">
                <img src={recipe.image} alt={recipe.name} className="w-full h-full object-cover object-top" />
              </div>
              <div className="p-4">
                <div className="flex items-center gap-1 mb-2">
                  {[...Array(5)].map((_, i) => {
                    const starNumber = i + 1;
                    if (recipe.rating >= starNumber) {
                      return <i key={i} className="ri-star-fill text-yellow-400"></i>;
                    } else if (recipe.rating >= starNumber - 0.5) {
                      return <i key={i} className="ri-star-half-fill text-yellow-400"></i>;
                    } else {
                      return <i key={i} className="ri-star-line text-yellow-400"></i>;
                    }
                  })}
                  <span className="text-xs text-gray-600 ml-1">({recipe.rating || 0})</span>
                </div>
                <h3 className="font-semibold text-lg mb-1">{recipe.name}</h3>
                <div className="flex items-center gap-3 text-sm text-gray-600 mb-3">
                  <div className="flex items-center gap-1">
                    <i className="ri-time-line"></i>
                    <span>{`${recipe.cookTimeMinutes} min` || 'N/A'}</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <i
                      className={`ri-fire-line ${
                        recipe.difficulty === 'Easy'
                          ? 'text-green-500'
                          : recipe.difficulty === 'Medium'
                          ? 'text-yellow-500'
                          : recipe.difficulty === 'Hard'
                          ? 'text-red-600'
                          : 'text-gray-400'
                      }`}></i>
                    <span>{recipe.difficulty || 'N/A'}</span>
                  </div>
                </div>
                <div className="flex flex-wrap gap-2 mb-3">
                  {recipe.tags?.map((tag) => (
                    <span key={tag} className="bg-gray-100 text-gray-700 px-2 py-1 rounded-full text-xs">
                      {tag}
                    </span>
                  ))}
                </div>
                <Link to={`/recipes/${recipe.id}`} className="text-primary font-medium text-sm flex items-center">
                  View Recipe <i className="ri-arrow-right-line ml-1"></i>
                </Link>
              </div>
            </div>
          ))}
        </div>
      )}
    {/* Show Pagination ONLY if needed */}
      {totalItems > PAGE_SIZE && (
        <Pagination
          currentPage={currentPage}
          totalPages={totalPages}
          onPageChange={setCurrentPage}
        />
      )}
    </div>
  );
};

export default FeaturedRecipesPage;
