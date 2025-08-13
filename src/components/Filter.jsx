// components/Filter.js
import React, { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { setFilters, fetchRecipes } from '../app/slices/recipesSlice';
import toast, { Toaster } from 'react-hot-toast';

export const Filter = () => {
  const dispatch = useDispatch();
  const { filters } = useSelector((state) => state.recipes);

  // Local state—syncs with Redux slice for initial & dynamic updates
const [mealType, setMealType] = useState(filters.mealType || []);
const [cuisine, setCuisine] = useState(filters.cuisine || []);
const [cookingTime, setCookingTime] = useState(filters.cookingTime || []);

const defaultFilters = {
     mealType: ['Dinner'],
    cuisine: [],
    cookingTime: [],
};

  // Keep local filter states in sync with redux filter state
  useEffect(() => {
  setMealType(filters.mealType || []);
  setCuisine(filters.cuisine || []);
  setCookingTime(filters.cookingTime || []);
  }, [filters]);

  const toggleSelection = (filterName, value) => {
    switch (filterName) {
      case 'mealType':
        setMealType((prev) =>
          prev.includes(value) ? prev.filter((v) => v !== value) : [...prev, value]
        );
        break;
      case 'cuisine':
        setCuisine((prev) =>
          prev.includes(value) ? prev.filter((v) => v !== value) : [...prev, value]
        );
        break;
      case 'cookingTime':
        setCookingTime((prev) =>
          prev.includes(value) ? prev.filter((v) => v !== value) : [...prev, value]
        );
        break;
      default:
        break;
    }
  };

  const applyFilters = () => {
    const filters = { mealType, cuisine, cookingTime };
    dispatch(setFilters(filters));
    dispatch(fetchRecipes(filters));
    toast.success('Filters applied!');
  };

  const clearAll = () => {
  setMealType(defaultFilters.mealType);
  setCuisine(defaultFilters.cuisine);
  setCookingTime(defaultFilters.cookingTime);
  dispatch(setFilters(defaultFilters));
  dispatch(fetchRecipes(defaultFilters));
  toast('Filters cleared', { icon: '🧹' });
  };

  return (
    <div className="md:w-1/4 lg:w-1/5">
      <Toaster />
      <div className="bg-white rounded-lg shadow-sm p-6 sticky top-24">
        <div className="flex items-center justify-between mb-4">
          <h3 className="font-semibold text-lg">Filters</h3>
          <button className="text-primary text-sm font-medium" onClick={clearAll}>
            Clear All
          </button>
        </div>

        {/* Meal Type */}
        <div className="mb-6">
          <h4 className="font-medium text-gray-800 mb-3">Meal Type</h4>
          <div className="space-y-2">
            {['Breakfast', 'Lunch', 'Dinner', 'Appetizer', 'Dessert'].map((item) => (
              <label key={item} className="flex items-center gap-2 text-sm text-gray-700 cursor-pointer">
                <input
                  type="checkbox"
                  className="custom-checkbox"
                  checked={mealType.includes(item)}
                  onChange={() => toggleSelection('mealType', item)}
                />
                <span>{item}</span>
              </label>
            ))}
          </div>
        </div>

        {/* Cuisine */}
        <div className="mb-6">
          <h4 className="font-medium text-gray-800 mb-3">Cuisine</h4>
          <div className="space-y-2">
            {['Italian', 'Asian', 'Korean', 'Japanese', 'American'].map((item) => (
              <label key={item} className="flex items-center gap-2 text-sm text-gray-700 cursor-pointer">
                <input
                  type="checkbox"
                  className="custom-checkbox"
                  checked={cuisine.includes(item)}
                  onChange={() => toggleSelection('cuisine', item)}
                />
                <span>{item}</span>
              </label>
            ))}
          </div>
        </div>

        {/* Cooking Time */}
        <div className="mb-6">
          <h4 className="font-medium text-gray-800 mb-3">Cooking Time</h4>
          <div className="space-y-2">
            {['Under 15 minutes', '15-30 minutes', '30-60 minutes', 'Over 60 minutes'].map((item) => (
              <label key={item} className="flex items-center gap-2 text-sm text-gray-700 cursor-pointer">
                <input
                  type="checkbox"
                  className="custom-checkbox"
                  checked={cookingTime.includes(item)}
                  onChange={() => toggleSelection('cookingTime', item)}/>
                <span>{item}</span>
              </label>
            ))}
          </div>
        </div>

        <button onClick={applyFilters}
          className="w-full bg-primary text-white py-2.5 rounded-lg font-medium hover:bg-primary/90 transition whitespace-nowrap !rounded-button">
          Apply Filters
        </button>
      </div>
    </div>
  );
};
