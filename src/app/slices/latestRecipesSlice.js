// app/slices/latestRecipesSlice.js
import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';

export const fetchLatestRecipes = createAsyncThunk(
  'latestRecipes/fetchLatestRecipes',
  async ({ sortBy = 'name', order = 'asc', filters = {} } = {}) => {
    // NOTE: dummyjson.com does not support complex filters in this example;
    // you can expand this for your API or filter client-side.

    // Build URL with sort params
    let url = `https://dummyjson.com/recipes?sortBy=${sortBy}&order=${order}`;

    const response = await fetch(url);
    if (!response.ok) throw new Error('Failed to fetch latest recipes');

    const data = await response.json();

    // data.recipes is full list

    // Apply client-side filtering if you want (example: filter by cuisine)
    const filteredRecipes = data.recipes.filter((recipe) => {
      return Object.entries(filters).every(([key, values]) => {
        if (!values.length) return true; // no filter on this key
        const recipeValue = recipe[key];
        if (Array.isArray(recipeValue))
          return values.some((v) => recipeValue.includes(v));
        else if (typeof recipeValue === 'string')
          return values.includes(recipeValue);
        return true;
      });
    });

    return filteredRecipes;
  }
);

const initialFilterState = {
  sortBy: 'name',
  order: 'asc',
  filters: {
    // example keys for filtering you want to support in UI
    cuisine: [],
    mealType: [],
    // add more if needed
  },
};

const latestRecipesSlice = createSlice({
  name: 'latestRecipes',
  initialState: {
    recipes: [],
    status: 'idle',
    error: null,
    filterState: initialFilterState,
    selectedFour: [], // the 4 recipes chosen daily
  },
  reducers: {
    setFilterState(state, action) {
      state.filterState = action.payload;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchLatestRecipes.pending, (state) => {
        state.status = 'loading';
        state.error = null;
      })
      .addCase(fetchLatestRecipes.fulfilled, (state, action) => {
        state.status = 'succeeded';
        state.recipes = action.payload;

        // Select 4 random recipes based on date for deterministic random

        const seed = Math.floor(new Date().getTime() / (1000 * 60 * 60 * 24)); // unique "day" number

        const shuffled = shuffleArrayWithSeed(action.payload, seed);

        state.selectedFour = shuffled.slice(0, 4);
      })
      .addCase(fetchLatestRecipes.rejected, (state, action) => {
        state.status = 'failed';
        state.error = action.error.message;
      });
  },
});

// Fisher-Yates shuffle with seed for deterministic random
function shuffleArrayWithSeed(array, seed) {
  const result = [...array];
  let random = mulberry32(seed);
  for (let i = result.length - 1; i > 0; i--) {
    const j = Math.floor(random() * (i + 1));
    [result[i], result[j]] = [result[j], result[i]];
  }
  return result;
}

// Seeded PRNG — from https://stackoverflow.com/a/47593316
function mulberry32(a) {
  return function() {
    let t = (a += 0x6d2b79f5);
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export const { setFilterState } = latestRecipesSlice.actions;

export default latestRecipesSlice.reducer;
