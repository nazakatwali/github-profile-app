import { useState } from "react";
import { motion } from "framer-motion";

/**
 * SearchBar Component
 * Provides a search input with submit button for GitHub username
 * @param {Function} onSearch - Callback function called when search is submitted
 * @param {boolean} isLoading - Loading state to disable input during fetch
 */
const SearchBar = ({ onSearch, isLoading = false }) => {
  const [username, setUsername] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (username.trim() && !isLoading) {
      onSearch(username.trim());
    }
  };

  return (
    <motion.form
      onSubmit={handleSubmit}
      className="w-full max-w-2xl mx-auto mb-8"
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
    >
      <div className="flex flex-col sm:flex-row gap-3">
        <div className="flex-1 relative">
          <input
            type="text"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            placeholder="Enter GitHub username (e.g., octocat)"
            className="w-full px-4 py-3 pl-12 rounded-lg border-2 border-gray-300 dark:border-gray-600 
                     bg-white dark:bg-gray-800 text-gray-900 dark:text-white
                     focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent
                     transition-all duration-200 placeholder-gray-400 dark:placeholder-gray-500"
            disabled={isLoading}
          />
          <svg
            className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
            />
          </svg>
        </div>
        <motion.button
          type="submit"
          disabled={isLoading || !username.trim()}
          className="px-6 py-3 bg-primary-600 hover:bg-primary-700 text-white font-semibold 
                   rounded-lg shadow-lg hover:shadow-xl transition-all duration-200
                   disabled:opacity-50 disabled:cursor-not-allowed
                   focus:outline-none focus:ring-2 focus:ring-primary-500 focus:ring-offset-2"
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
        >
          {isLoading ? "Searching..." : "Search"}
        </motion.button>
      </div>
    </motion.form>
  );
};

export default SearchBar;

