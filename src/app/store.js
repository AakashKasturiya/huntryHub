import { configureStore } from '@reduxjs/toolkit';
import recipesReducer from './slices/recipesSlice';
import savedRecipesReducer from './slices/savedRecipesSlice'; // ✅ Import your savedRecipes slice
import searchReducer from './slices/searchSlice'; // ✅ Add this
import mealTypeReducer from './slices/mealTypeSlice'; // ✅ Add this
import latestRecipesReducer from './slices/latestRecipesSlice';
import chefsReducer from './slices/chefsSlice';

export const store = configureStore({
  reducer: {
    recipes: recipesReducer,
    savedRecipes: savedRecipesReducer, // ✅ Register it here
    search: searchReducer, // ✅ Register reducer
    mealType: mealTypeReducer, // ✅ Include in reducer
    latestRecipes: latestRecipesReducer,
    chefs: chefsReducer,
     
  },
});