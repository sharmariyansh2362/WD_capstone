import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import axios from "axios";

export const fetchBooks = createAsyncThunk("books/fetchBooks", async (query) => {
  const res = await axios.get(
    `https://openlibrary.org/search.json?q=${encodeURIComponent(query)}&limit=24&fields=key,title,author_name,first_publish_year,subject,cover_i,edition_count`
  );
  return res.data.docs;
});

const booksSlice = createSlice({
  name: "books",
  initialState: {
    items: [],
    status: "idle",
    error: null,
    searchQuery: "mathematics",
    sortBy: "title",
    filterYear: "",
  },
  reducers: {
    setSearchQuery: (state, action) => { state.searchQuery = action.payload; },
    setSortBy: (state, action) => { state.sortBy = action.payload; },
    setFilterYear: (state, action) => { state.filterYear = action.payload; },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchBooks.pending, (state) => { state.status = "loading"; })
      .addCase(fetchBooks.fulfilled, (state, action) => {
        state.status = "succeeded";
        state.items = action.payload;
      })
      .addCase(fetchBooks.rejected, (state, action) => {
        state.status = "failed";
        state.error = action.error.message;
      });
  },
});

export const { setSearchQuery, setSortBy, setFilterYear } = booksSlice.actions;
export default booksSlice.reducer;
