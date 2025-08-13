import React, { useEffect } from 'react';
import { Link, useParams } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { fetchMealTypeRecipes } from '../app/slices/mealTypeSlice';
import { SkeletonLoader } from '../components/SkeletonLoader';

export const MealTypeDetail = () => {
  const { type } = useParams();
  const dispatch = useDispatch();

  const { recipesByType, recipeListStatus, error } = useSelector((state) => state.mealType);

  useEffect(() => {
    if (type) {
      dispatch(fetchMealTypeRecipes(type));
    }
  }, [type, dispatch]);

  const renderStars = (rating) => {
    const stars = [];
    const fullStars = Math.floor(rating);
    const hasHalfStar = rating - fullStars >= 0.5;
    const totalStars = 5;

    for (let i = 0; i < fullStars; i++) {
      stars.push(<i key={i} className="ri-star-fill text-sm"></i>);
    }
    if (hasHalfStar) {
      stars.push(<i key="half" className="ri-star-half-line text-sm"></i>);
    }
    while (stars.length < totalStars) {
      stars.push(<i key={`empty-${stars.length}`} className="ri-star-line text-sm"></i>);
    }
    return stars;
  };

  return (
    <main className="px-4 py-6 max-w-6xl mx-auto">
      <h2 className="text-2xl font-bold mb-4 capitalize">{type} Recipes</h2>

      {recipeListStatus === 'failed' && <p className="text-red-500">{error}</p>}

      {recipeListStatus === 'loading' && (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {Array.from({ length: 8 }).map((_, idx) => (
            <SkeletonLoader key={idx} />
          ))}
        </div>
      )}

      {recipeListStatus === 'succeeded' && recipesByType.length === 0 && (
        <p className="text-gray-500">No recipes found for this type.</p>
      )}

      {recipeListStatus === 'succeeded' && recipesByType.length > 0 && (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {recipesByType.map((recipe, index) => (
            <Link to={`/recipes/${recipe.id}`} key={index}>
              <div className="bg-white rounded-lg shadow-sm hover:shadow-md transition-shadow cursor-pointer border border-gray-100">
                <div className="relative">
                  <img
                    src={recipe.image}
                    alt={recipe.name}
                    className="w-full h-48 object-cover rounded-t-lg object-top"
                  />
                  <button className="absolute top-3 right-3 w-8 h-8 flex items-center justify-center bg-white rounded-full shadow-sm hover:shadow-md transition-shadow">
                    <i className="ri-heart-line text-gray-600 hover:text-red-500"></i>
                  </button>
                  <div className="absolute bottom-3 left-3 bg-white px-2 py-1 rounded text-xs font-medium">
                    {recipe.cookTimeMinutes === 0 ? '10' : recipe.cookTimeMinutes} min
                  </div>
                </div>
                <div className="p-4">
                  <h3 className="font-bold text-lg text-gray-900 mb-2">{recipe.name}</h3>
                  <div className="flex items-center mb-2">
                    <div className="flex text-yellow-400">{renderStars(recipe.rating)}</div>
                    <span className="text-sm text-gray-500 ml-2">
                      {recipe.rating} ({recipe.reviewCount})
                    </span>
                  </div>
                  <p className="text-gray-600 text-sm mb-3 line-clamp-2">
                    {recipe.instructions?.slice(0, 20)}...
                  </p>
                  <div className="flex items-center justify-between text-sm text-gray-500">
                    <span className="flex items-center">
                      <i className="ri-time-line text-xs mr-1"></i>
                      {recipe.cookTimeMinutes === 0 ? '10' : recipe.cookTimeMinutes} min
                    </span>
                    <span className="flex items-center">
                      <i className="ri-user-line text-xs mr-1"></i>
                      {recipe.servings} servings
                    </span>
                    <span
                      className={`${
                        recipe.difficulty === 'Easy'
                          ? 'bg-green-100 text-green-800'
                          : recipe.difficulty === 'Medium'
                          ? 'bg-yellow-100 text-yellow-800'
                          : 'bg-red-100 text-red-800'
                      } px-2 py-1 rounded-full text-xs`}
                    >
                      {recipe.difficulty}
                    </span>
                  </div>
                </div>
              </div>
            </Link>
          ))}
        </div>
      )}
    </main>
  );
};
