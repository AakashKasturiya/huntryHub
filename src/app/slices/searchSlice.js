// app/slices/searchSlice.js
import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';

export const fetchSearchResults = createAsyncThunk(
  'search/fetchSearchResults',
  async (query) => {
    const res = await fetch(`https://dummyjson.com/recipes/search?q=${query}`);
    const data = await res.json();
    return data.recipes;
  }
);

const searchSlice = createSlice({
  name: 'search',
  initialState: {
    query: '',
    results: [],
    status: 'idle',
    error: null,
    isModalOpen: false
  },
  reducers: {
    setQuery: (state, action) => {
      state.query = action.payload;
    },
    setModalOpen: (state, action) => {
      state.isModalOpen = action.payload;
    }
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchSearchResults.pending, (state) => {
        state.status = 'loading';
      })
      .addCase(fetchSearchResults.fulfilled, (state, action) => {
        state.status = 'succeeded';
        state.results = action.payload;
      })
      .addCase(fetchSearchResults.rejected, (state, action) => {
        state.status = 'failed';
        state.error = action.error.message;
      });
  }
});

export const { setQuery, setModalOpen } = searchSlice.actions;
export default searchSlice.reducer;
