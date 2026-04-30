import { Link } from "react-router-dom";

export default function BookCard({ book }) {
  const coverId = book.cover_i;
  const coverUrl = coverId
    ? `https://covers.openlibrary.org/b/id/${coverId}-M.jpg`
    : null;
  const bookId = book.key?.replace("/works/", "");

  return (
    <Link
      to={`/book/${bookId}`}
      className="card-hover fade-in bg-white dark:bg-gray-900 rounded-2xl overflow-hidden border border-amber-100 dark:border-gray-800 flex flex-col"
    >
      <div className="h-48 bg-amber-100 dark:bg-gray-800 flex items-center justify-center overflow-hidden">
        {coverUrl ? (
          <img src={coverUrl} alt={book.title} className="h-full w-full object-cover" />
        ) : (
          <span className="text-5xl">📖</span>
        )}
      </div>
      <div className="p-4 flex flex-col gap-1 flex-1">
        <h3 className="font-display text-base font-semibold leading-snug line-clamp-2 text-gray-900 dark:text-gray-100">
          {book.title}
        </h3>
        <p className="text-xs text-amber-700 dark:text-amber-400 font-medium">
          {book.author_name?.[0] ?? "Unknown Author"}
        </p>
        <p className="text-xs text-gray-400 mt-auto pt-2">
          {book.first_publish_year ? `Published: ${book.first_publish_year}` : ""}
          {book.edition_count ? ` · ${book.edition_count} editions` : ""}
        </p>
      </div>
    </Link>
  );
}
