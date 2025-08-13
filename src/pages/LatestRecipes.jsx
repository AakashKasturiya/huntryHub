import React, { useEffect } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { fetchLatestRecipes, setFilterState } from '../app/slices/latestRecipesSlice';
import { EmptyState } from '../components/EmptyState';
import {SkeletonLoader} from "../components/SkeletonLoader";
import { selectChefs } from '../app/slices/chefsSlice';

export const LatestRecipes = () => {
const dispatch = useDispatch();

 const chefs = useSelector(selectChefs);



const { status, error, selectedFour, filterState } = useSelector((state) => state.latestRecipes);

useEffect(() => {
dispatch(fetchLatestRecipes(filterState));
}, [dispatch, filterState]);

// (Optional) Implement UI controls (Filter/Sort buttons logic) here that update filterState
// For example:
// const onSortChange = (sortBy, order) => {
// dispatch(setFilterState({
// ...filterState,
// sortBy,
// order,
// }));
// };

if(status === 'loading') {
return (
<main className="w-full px-4 py-6">
    <div className="max-w-6xl mx-auto">
       
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {[...Array(4)].map((_, i) => (
                <SkeletonLoader key={i} />
                ))}
            </div>
      
    </div>
</main>
);
}
if (status === 'failed') return <p>Error: {error}</p>;

return (
<main className="w-full px-4 py-6">
    <div className="max-w-6xl mx-auto">
        <div className="flex items-center justify-between mb-6">
            <h2 className="text-2xl font-semibold text-gray-900">Today's Picks</h2>
            {/* <div className="flex gap-2">
                <button
                    className="flex items-center gap-2 text-gray-600 font-medium !rounded-button px-4 py-2 hover:bg-gray-100">
                    <i className="ri-filter-3-line"></i>
                    Filter
                </button>
                <button
                    className="flex items-center gap-2 text-gray-600 font-medium !rounded-button px-4 py-2 hover:bg-gray-100">
                    <i className="ri-sort-desc"></i>
                    Sort
                </button>
            </div> */}
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
           {selectedFour.map((recipe) => {
  const chefIndex = (recipe.id - 1) % chefs.length;
  const chef = chefs[chefIndex];

  return (
    <div key={recipe.id} className="recipe-card bg-white rounded-2xl shadow-sm hover:shadow-md transition-all duration-300 overflow-hidden cursor-pointer">
      <div className="h-48 relative overflow-hidden">
        <img src={recipe.image} alt={recipe.name} className="w-full h-full object-cover" />
        <button className="absolute top-4 right-4 w-8 h-8 bg-white/90 backdrop-blur rounded-full flex items-center justify-center hover:bg-white">
          <i className="ri-heart-line text-gray-700"></i>
        </button>
      </div>
      <div className="p-4">
        <div className="flex items-center gap-2 mb-2">
          <span className="text-xs font-medium text-primary bg-primary/10 px-2 py-1 rounded-full">
            {recipe.cuisine === 'Pakistani' ? 'Indian' : recipe.cuisine || 'N/A'}
          </span>
          <span className="text-xs font-medium text-gray-600">
            {recipe.cookTimeMinutes ? `${recipe.cookTimeMinutes} mins` : 'N/A'}
          </span>
        </div>
        <h3 className="font-semibold text-gray-900 text-lg mb-1">{recipe.name}</h3>
        <p className="text-sm text-gray-500 mb-3">
          {recipe.description || recipe.tags?.join(', ') || 'Delicious recipe'}
        </p>
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <i class="ri-user-line"></i>
            <span className="text-sm text-gray-600">{chef.name}</span>
          </div>
          <div className="flex items-center gap-1 text-sm text-gray-500">
            <i className="ri-star-fill text-yellow-400"></i> {recipe.rating || 'N/A'}
          </div>
        </div>
      </div>
    </div>
  );
})}

            {selectedFour.length === 0 &&
            <EmptyState />}
        </div>
    </div>
</main>
);
};