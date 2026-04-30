import { configureStore } from "@reduxjs/toolkit";
import booksReducer from "./booksSlice";
import themeReducer from "./themeSlice";

export const store = configureStore({
  reducer: {
    books: booksReducer,
    theme: themeReducer,
  },
});
