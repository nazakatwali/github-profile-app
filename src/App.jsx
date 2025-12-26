import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useGetUserQuery } from "./services/githubApi";
import SearchBar from "./components/SearchBar";
import ProfileCard from "./components/ProfileCard";
import LoadingSpinner from "./components/LoadingSpinner";
import ErrorMessage from "./components/ErrorMessage";
import ThemeToggle from "./components/ThemeToggle";

/**
 * Main App Component
 * GitHub Profile App with modern UI, dark mode, and animations
 * Uses RTK Query for data fetching
 */
function App() {
  const [username, setUsername] = useState("octocat"); // Default to octocat

  // RTK Query hook to fetch GitHub user data
  const {
    data: user,
    isLoading,
    isError,
    error,
    refetch,
  } = useGetUserQuery(username, {
    skip: !username, // Skip query if username is empty
  });

  // Debug: Log to console to verify component is rendering
  useEffect(() => {
    console.log("App component mounted", { username, isLoading, isError, hasUser: !!user });
  }, [username, isLoading, isError, user]);

  /**
   * Handle search submission
   * @param {string} searchUsername - GitHub username to search for
   */
  const handleSearch = (searchUsername) => {
    if (searchUsername && searchUsername.trim() !== "") {
      setUsername(searchUsername.trim());
    }
  };

  // Get error message from RTK Query error
  const getErrorMessage = () => {
    if (error) {
      if (error.status === 404) {
        return `User "${username}" not found. Please check the username and try again.`;
      }
      if (error.status === 403) {
        return "API rate limit exceeded. Please try again later.";
      }
      return error.data?.message || "Failed to fetch user data. Please try again.";
    }
    return "An unexpected error occurred.";
  };

  return (
    <div 
      className="min-h-screen bg-gray-50 dark:bg-gray-900 transition-colors duration-200"
      style={{ minHeight: '100vh', backgroundColor: '#f9fafb' }}
    >
      {/* Debug: Visible test element */}
      <div style={{ 
        position: 'fixed', 
        top: 0, 
        left: 0, 
        right: 0, 
        backgroundColor: '#dc2626', 
        color: 'white', 
        padding: '0.5rem', 
        textAlign: 'center',
        zIndex: 9999,
        display: 'none' // Set to 'block' for debugging
      }}>
        DEBUG: App is rendering
      </div>
      
      {/* Theme Toggle Button */}
      <ThemeToggle />

      {/* Main Container */}
      <div className="container mx-auto px-4 py-8 sm:py-12" style={{ maxWidth: '1280px', margin: '0 auto', padding: '2rem 1rem' }}>
        {/* Header Section */}
        <motion.header
          className="text-center mb-8 sm:mb-12"
          initial={{ opacity: 0, y: -30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <h1 
            className="text-4xl sm:text-5xl md:text-6xl font-bold text-gray-900 dark:text-white mb-3"
            style={{ fontSize: '2.5rem', fontWeight: 'bold', color: '#111827', marginBottom: '0.75rem' }}
          >
            GitHub Profile
            <span 
              className="block text-primary-600 dark:text-primary-400"
              style={{ display: 'block', color: '#0284c7' }}
            >
              Explorer
            </span>
          </h1>
          <p 
            className="text-lg sm:text-xl text-gray-600 dark:text-gray-400 max-w-2xl mx-auto"
            style={{ fontSize: '1.125rem', color: '#4b5563', maxWidth: '42rem', margin: '0 auto' }}
          >
            Discover GitHub profiles, repositories, and statistics in a beautiful,
            modern interface
          </p>
        </motion.header>

        {/* Search Bar */}
        <SearchBar onSearch={handleSearch} isLoading={isLoading} />

        {/* Content Section */}
        <AnimatePresence mode="wait">
          {isLoading ? (
            <motion.div
              key="loading"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
            >
              <LoadingSpinner message="Fetching GitHub profile..." />
            </motion.div>
          ) : isError ? (
            <motion.div
              key="error"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
            >
              <ErrorMessage
                message={getErrorMessage()}
                onRetry={() => refetch()}
              />
            </motion.div>
          ) : user ? (
            <motion.div
              key="profile"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
            >
              <ProfileCard user={user} />
            </motion.div>
          ) : null}
        </AnimatePresence>

        {/* Footer */}
        <motion.footer
          className="mt-12 text-center text-gray-600 dark:text-gray-400 text-sm"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.8 }}
        >
          <p>
            Built with React, Redux Toolkit, RTK Query, TailwindCSS & Framer Motion
          </p>
        </motion.footer>
      </div>
    </div>
  );
}

export default App;
