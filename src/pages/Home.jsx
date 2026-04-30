import { useEffect, useMemo } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchBooks } from "../store/booksSlice";
import SearchBar from "../components/SearchBar";
import BookCard from "../components/BookCard";

export default function Home() {
  const dispatch = useDispatch();
  const { items, status, error, sortBy, filterYear } = useSelector((s) => s.books);

  useEffect(() => {
    dispatch(fetchBooks("mathematics"));
  }, []);

  const processed = useMemo(() => {
    let list = [...items];

    // Filter by year
    if (filterYear) {
      list = list.filter((b) => b.first_publish_year && b.first_publish_year >= Number(filterYear));
    }

    // Sort
    if (sortBy === "title") list.sort((a, b) => (a.title || "").localeCompare(b.title || ""));
    if (sortBy === "title_desc") list.sort((a, b) => (b.title || "").localeCompare(a.title || ""));
    if (sortBy === "year_asc") list.sort((a, b) => (a.first_publish_year || 0) - (b.first_publish_year || 0));
    if (sortBy === "year_desc") list.sort((a, b) => (b.first_publish_year || 0) - (a.first_publish_year || 0));

    return list;
  }, [items, sortBy, filterYear]);

  return (
    <main className="px-6 py-10 max-w-7xl mx-auto">
      {/* Hero */}
      <div className="text-center mb-10">
        <h1 className="font-display text-4xl md:text-5xl font-bold text-amber-900 dark:text-amber-300 mb-3">
          Explore the World of Knowledge
        </h1>
        <p className="text-gray-500 dark:text-gray-400 text-base max-w-xl mx-auto">
          Search millions of educational books powered by the Open Library API. Filter, sort, and discover.
        </p>
      </div>

      {/* Search & Filters */}
      <div className="mb-8">
        <SearchBar />
      </div>

      {/* Status */}
      {status === "loading" && (
        <div className="text-center py-20 text-amber-500 text-lg animate-pulse">Loading books...</div>
      )}
      {status === "failed" && (
        <div className="text-center py-20 text-red-500">Error: {error}</div>
      )}

      {/* Results Count */}
      {status === "succeeded" && (
        <p className="text-sm text-gray-400 mb-4">{processed.length} books found</p>
      )}

      {/* Grid */}
      {status === "succeeded" && processed.length === 0 && (
        <div className="text-center py-20 text-gray-400">No books found. Try a different search!</div>
      )}
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4">
        {processed.map((book, i) => (
          <BookCard key={book.key || i} book={book} />
        ))}
      </div>
    </main>
  );
}
