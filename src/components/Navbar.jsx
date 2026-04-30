import { Link } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { toggleTheme } from "../store/themeSlice";

export default function Navbar() {
  const dispatch = useDispatch();
  const dark = useSelector((s) => s.theme.dark);

  return (
    <nav className="sticky top-0 z-50 bg-amber-50/80 dark:bg-gray-950/80 backdrop-blur border-b border-amber-200 dark:border-gray-800 px-6 py-4 flex items-center justify-between">
      <Link to="/" className="font-display text-2xl font-bold text-amber-800 dark:text-amber-400 tracking-tight">
        📚 EduExplorer
      </Link>
      <div className="flex items-center gap-6">
        <Link to="/" className="font-body text-sm font-medium hover:text-amber-700 dark:hover:text-amber-400 transition-colors">
          Home
        </Link>
        <Link to="/about" className="font-body text-sm font-medium hover:text-amber-700 dark:hover:text-amber-400 transition-colors">
          About
        </Link>
        <button
          onClick={() => dispatch(toggleTheme())}
          className="px-3 py-1.5 rounded-full border border-amber-300 dark:border-gray-600 text-sm font-medium bg-white dark:bg-gray-800 hover:bg-amber-100 dark:hover:bg-gray-700 transition-colors"
        >
          {dark ? "☀️ Light" : "🌙 Dark"}
        </button>
      </div>
    </nav>
  );
}
