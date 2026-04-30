import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import axios from "axios";

export default function BookDetail() {
  const { id } = useParams();
  const [book, setBook] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchDetail = async () => {
      try {
        setLoading(true);
        const res = await axios.get(`https://openlibrary.org/works/${id}.json`);
        setBook(res.data);
      } catch (e) {
        setError("Could not load book details.");
      } finally {
        setLoading(false);
      }
    };
    fetchDetail();
  }, [id]);

  if (loading) return <div className="text-center py-32 text-amber-500 animate-pulse text-lg">Loading...</div>;
  if (error) return <div className="text-center py-32 text-red-500">{error}</div>;
  if (!book) return null;

  const description =
    typeof book.description === "string"
      ? book.description
      : book.description?.value ?? "No description available.";

  const coverId = book.covers?.[0];
  const coverUrl = coverId ? `https://covers.openlibrary.org/b/id/${coverId}-L.jpg` : null;

  return (
    <main className="max-w-4xl mx-auto px-6 py-12">
      <Link to="/" className="text-sm text-amber-600 dark:text-amber-400 hover:underline mb-6 inline-block">
        ← Back to Search
      </Link>
      <div className="flex flex-col md:flex-row gap-10">
        <div className="flex-shrink-0 w-48 h-64 bg-amber-100 dark:bg-gray-800 rounded-xl overflow-hidden flex items-center justify-center shadow-lg">
          {coverUrl ? (
            <img src={coverUrl} alt={book.title} className="w-full h-full object-cover" />
          ) : (
            <span className="text-6xl">📖</span>
          )}
        </div>
        <div className="flex flex-col gap-4">
          <h1 className="font-display text-3xl font-bold text-amber-900 dark:text-amber-300">{book.title}</h1>
          {book.subjects && (
            <div className="flex flex-wrap gap-2">
              {book.subjects.slice(0, 6).map((s, i) => (
                <span key={i} className="px-2 py-0.5 rounded-full bg-amber-100 dark:bg-gray-800 text-amber-700 dark:text-amber-400 text-xs font-medium">
                  {s}
                </span>
              ))}
            </div>
          )}
          <p className="text-gray-600 dark:text-gray-300 text-sm leading-relaxed">{description}</p>
          <a
            href={`https://openlibrary.org/works/${id}`}
            target="_blank"
            rel="noreferrer"
            className="mt-2 inline-block px-5 py-2.5 rounded-xl bg-amber-600 hover:bg-amber-700 text-white text-sm font-semibold transition-colors w-fit"
          >
            View on Open Library →
          </a>
        </div>
      </div>
    </main>
  );
}
