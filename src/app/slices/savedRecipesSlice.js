import { createSlice } from '@reduxjs/toolkit';

const savedRecipesSlice = createSlice({
  name: 'savedRecipes',
  initialState: {
    items: [],
  },
  reducers: {
    saveRecipe: (state, action) => {
      const exists = state.items.find((item) => item.id === action.payload.id);
      if (!exists) {
        state.items.push(action.payload);
      }
    },
    removeRecipe: (state, action) => {
      state.items = state.items.filter((item) => item.id !== action.payload);
    },
  },
});

export const { saveRecipe, removeRecipe } = savedRecipesSlice.actions;
export default savedRecipesSlice.reducer;
