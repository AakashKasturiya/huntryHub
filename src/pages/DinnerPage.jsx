import React, { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { fetchRecipes } from '../app/slices/recipesSlice';
import { Link } from 'react-router-dom';

export const DinnerPage = () => {
  const dispatch = useDispatch();
  const { recipes, status, error } = useSelector((state) => state.recipes);
  
  useEffect(() => {
  dispatch(fetchRecipes());
  }, [dispatch]);
  
  if (status === 'loading') return <p>Loading...</p>;
  if (status === 'failed') return <p>Error: {error}</p>;
  

  return (
    <div className='container px-36'>
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
    {console.log(recipes)}
    {recipes.map((recipe) => (

    <div key={recipe.id} className="bg-white rounded-lg shadow-sm overflow-hidden recipe-card transition duration-300">
      <div className="relative h-48">
        <img src={recipe.image} alt={recipe.name} className="w-full h-full object-cover object-top" />
        <div className="absolute top-3 right-3 bg-white rounded-full p-1.5 shadow-md">
          {/* Example: bookmarked icon, adjust conditionally if needed */}
          <i className="ri-bookmark-line text-gray-700"></i>
        </div>
      </div>
      <div className="p-4">
        <div className="flex items-center gap-1 mb-2">
          {[...Array(5)].map((_, i) => {
          const starNumber = i + 1;
          if (recipe.rating >= starNumber) {
          // full star
          return <i key={i} className="ri-star-fill text-yellow-400"></i>;
          } else if (recipe.rating >= starNumber - 0.5) {
          // half star
          return <i key={i} className="ri-star-half-fill text-yellow-400"></i>;
          } else {
          // empty star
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
            <i className={`ri-fire-line ${ recipe.difficulty==='Easy' ? 'text-green-500' : recipe.difficulty==='Medium'
              ? 'text-yellow-500' : recipe.difficulty==='Hard' ? 'text-red-600' : 'text-gray-400' }`}></i>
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
    </div>
  )
}
