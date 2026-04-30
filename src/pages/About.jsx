export default function About() {
  return (
    <main className="max-w-2xl mx-auto px-6 py-16 text-center">
      <h1 className="font-display text-4xl font-bold text-amber-900 dark:text-amber-300 mb-4">About EduExplorer</h1>
      <p className="text-gray-500 dark:text-gray-400 mb-6 leading-relaxed">
        EduExplorer is a React-based educational book discovery platform built using the Open Library public API.
        It lets users search, filter, and sort millions of books across all subjects — making learning resources more accessible.
      </p>
      <div className="grid grid-cols-2 gap-4 text-left mt-8">
        {[
          ["🔧 Tech Stack", "React + Vite, Redux Toolkit, React Router, Tailwind CSS"],
          ["🌐 API Used", "Open Library API (openlibrary.org)"],
          ["✨ Features", "Search, Filter by year, Sort, Dark Mode, Book Detail Page"],
          ["⚡ Performance", "Debounced API calls, useMemo for filtering/sorting"],
        ].map(([title, desc]) => (
          <div key={title} className="bg-white dark:bg-gray-900 rounded-xl p-4 border border-amber-100 dark:border-gray-800">
            <p className="font-semibold text-amber-700 dark:text-amber-400 text-sm mb-1">{title}</p>
            <p className="text-xs text-gray-500 dark:text-gray-400">{desc}</p>
          </div>
        ))}
      </div>
    </main>
  );
}
