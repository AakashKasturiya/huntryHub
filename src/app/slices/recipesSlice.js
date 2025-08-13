// app/slices/recipesSlice.js
import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';

// Fetch all recipes (and filter them)
export const fetchRecipes = createAsyncThunk(
  'recipes/fetchRecipes',
  async (filters = {}) => {
    const res = await fetch('https://dummyjson.com/recipes');
    const data = await res.json();

    // If no filters, show all
    if (!filters || Object.keys(filters).length === 0) {
      return { recipes: data.recipes };
    }

    const filteredRecipes = data.recipes.filter((recipe) => {
      return Object.entries(filters).every(([filterKey, filterValues]) => {
        if (!Array.isArray(filterValues) || filterValues.length === 0) return true;

        // Special case: filter by cooking time buckets
        if (filterKey === 'cookingTime') {
          return filterValues.some((range) => {
            const time = recipe.cookTimeMinutes || 0;
            if (range === 'Under 15 minutes') return time < 15;
            if (range === '15-30 minutes') return time >= 15 && time <= 30;
            if (range === '30-60 minutes') return time > 30 && time <= 60;
            if (range === 'Over 60 minutes') return time > 60;
            return false;
          });
        }

        // Standard filtering for arrays and strings
        const recipeValue = recipe[filterKey];
        if (Array.isArray(recipeValue)) {
          return filterValues.some((val) => recipeValue.includes(val));
        } else if (typeof recipeValue === 'string') {
          return filterValues.includes(recipeValue);
        }
        return true; // if non-array/non-string
      });
    });

    return { recipes: filteredRecipes };
  }
);

// Fetch a single recipe by ID
export const fetchRecipeById = createAsyncThunk(
  'recipes/fetchRecipeById',
  async (id, { rejectWithValue }) => {
    try {
      const res = await fetch(`https://dummyjson.com/recipes/${id}`);
      if (!res.ok) throw new Error('Failed to fetch recipe');
      const data = await res.json();
      return data;
    } catch (error) {
      return rejectWithValue(error.message);
    }
  }
);

const recipesSlice = createSlice({
  name: 'recipes',
  initialState: {
    recipes: [],
    recipeDetail: null,
    listStatus: 'idle',
    listError: null,
    detailStatus: 'idle',
    detailError: null,
    filters: {
    mealType: ['Dinner'],      // default checked
    cuisine: [],           // default checked
    cookingTime: [], // default checked
      // if you add more filters, add them here
    },
  },
  reducers: {
    setFilters(state, action) {
      state.filters = action.payload;
    },
    resetRecipeDetail(state) {
      state.recipeDetail = null;
      state.detailStatus = 'idle';
      state.detailError = null;
    },
  },
  extraReducers: (builder) => {
    builder
      // List
      .addCase(fetchRecipes.pending, (state) => {
        state.listStatus = 'loading';
      })
      .addCase(fetchRecipes.fulfilled, (state, action) => {
        state.listStatus = 'succeeded';
        state.recipes = action.payload.recipes;
      })
      .addCase(fetchRecipes.rejected, (state, action) => {
        state.listStatus = 'failed';
        state.listError = action.error.message;
      })
      // Detail
      .addCase(fetchRecipeById.pending, (state) => {
        state.detailStatus = 'loading';
        state.detailError = null;
      })
      .addCase(fetchRecipeById.fulfilled, (state, action) => {
        state.detailStatus = 'succeeded';
        state.recipeDetail = action.payload;
      })
      .addCase(fetchRecipeById.rejected, (state, action) => {
        state.detailStatus = 'failed';
        state.detailError = action.payload || action.error.message;
      });
  },
});

export const { setFilters, resetRecipeDetail } = recipesSlice.actions;
export default recipesSlice.reducer;
