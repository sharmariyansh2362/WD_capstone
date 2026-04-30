import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { setSearchQuery, setSortBy, setFilterYear, fetchBooks } from "../store/booksSlice";
import { useDebounce } from "../hooks/useDebounce";
import { useEffect } from "react";

export default function SearchBar() {
  const dispatch = useDispatch();
  const { sortBy, filterYear } = useSelector((s) => s.books);
  const [inputVal, setInputVal] = useState("mathematics");
  const debounced = useDebounce(inputVal, 600);

  useEffect(() => {
    if (debounced.trim()) {
      dispatch(setSearchQuery(debounced));
      dispatch(fetchBooks(debounced));
    }
  }, [debounced]);

  return (
    <div className="flex flex-col gap-3 md:flex-row md:items-center md:gap-4 w-full max-w-4xl mx-auto">
      {/* Search Input */}
      <div className="relative flex-1">
        <span className="absolute left-3 top-1/2 -translate-y-1/2 text-amber-500">🔍</span>
        <input
          type="text"
          value={inputVal}
          onChange={(e) => setInputVal(e.target.value)}
          placeholder="Search books, topics, authors..."
          className="w-full pl-9 pr-4 py-2.5 rounded-xl border border-amber-200 dark:border-gray-700 bg-white dark:bg-gray-900 text-sm font-body focus:outline-none focus:ring-2 focus:ring-amber-400 dark:focus:ring-amber-500 transition"
        />
      </div>

      {/* Sort */}
      <select
        value={sortBy}
        onChange={(e) => dispatch(setSortBy(e.target.value))}
        className="px-3 py-2.5 rounded-xl border border-amber-200 dark:border-gray-700 bg-white dark:bg-gray-900 text-sm font-body focus:outline-none focus:ring-2 focus:ring-amber-400 transition"
      >
        <option value="title">Sort: Title A–Z</option>
        <option value="title_desc">Sort: Title Z–A</option>
        <option value="year_asc">Sort: Oldest First</option>
        <option value="year_desc">Sort: Newest First</option>
      </select>

      {/* Filter by Year */}
      <input
        type="number"
        value={filterYear}
        onChange={(e) => dispatch(setFilterYear(e.target.value))}
        placeholder="Filter by year..."
        min="1000"
        max="2024"
        className="w-36 px-3 py-2.5 rounded-xl border border-amber-200 dark:border-gray-700 bg-white dark:bg-gray-900 text-sm font-body focus:outline-none focus:ring-2 focus:ring-amber-400 transition"
      />
    </div>
  );
}
