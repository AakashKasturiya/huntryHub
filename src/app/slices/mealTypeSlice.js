// src/app/slices/mealTypeSlice.js
import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';

// Thunk: Get counts for all meal types
export const fetchMealTypeCounts = createAsyncThunk(
  'mealType/fetchCounts',
  async () => {
    const mealTypes = [
      'Snacks', 'Breakfast', 'Lunch', 'Dinner', 'Dessert',
      'Beverage', 'Side Dish', 'Appetizer'
    ];

    const counts = {};
    await Promise.all(
      mealTypes.map(async (type) => {
        const res = await fetch(`https://dummyjson.com/recipes/meal-type/${type.toLowerCase()}`);
        const data = await res.json();
        counts[type] = data.recipes?.length || 0;
      })
    );
    return counts;
  }
);

// Thunk: Get recipes for one specific meal type
export const fetchMealTypeRecipes = createAsyncThunk(
  'mealType/fetchRecipesByType',
  async (mealType) => {
    const res = await fetch(`https://dummyjson.com/recipes/meal-type/${mealType.toLowerCase()}`);
    const data = await res.json();
    return { mealType, recipes: data.recipes || [] };
  }
);

// Slice
const mealTypeSlice = createSlice({
  name: 'mealType',
  initialState: {
    counts: {},
    recipesByType: [],
    status: 'idle',
    recipeListStatus: 'idle',
    error: null,
  },
  reducers: {},
  extraReducers: (builder) => {
    builder

      // Meal Type Counts
      .addCase(fetchMealTypeCounts.pending, (state) => {
        state.status = 'loading';
      })
      .addCase(fetchMealTypeCounts.fulfilled, (state, action) => {
        state.status = 'succeeded';
        state.counts = action.payload;
      })
      .addCase(fetchMealTypeCounts.rejected, (state, action) => {
        state.status = 'failed';
        state.error = action.error.message;
      })

      // Recipes by Type
      .addCase(fetchMealTypeRecipes.pending, (state) => {
        state.recipeListStatus = 'loading';
      })
      .addCase(fetchMealTypeRecipes.fulfilled, (state, action) => {
        state.recipeListStatus = 'succeeded';
        state.recipesByType = action.payload.recipes;
      })
      .addCase(fetchMealTypeRecipes.rejected, (state, action) => {
        state.recipeListStatus = 'failed';
        state.error = action.error.message;
      });
  },
});

// ✅ Export everything once only
export default mealTypeSlice.reducer;
