import { motion } from "framer-motion";

/**
 * ErrorMessage Component
 * Displays error messages with a user-friendly design
 * @param {string} message - Error message to display
 * @param {Function} onRetry - Optional retry callback function
 */
const ErrorMessage = ({ message, onRetry }) => {
  return (
    <motion.div
      className="bg-red-50 dark:bg-red-900/20 border-2 border-red-200 dark:border-red-800 
               rounded-lg p-6 text-center"
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.3 }}
    >
      <div className="flex flex-col items-center">
        <svg
          className="w-12 h-12 text-red-500 dark:text-red-400 mb-3"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
          />
        </svg>
<h3 className="text-lg font-semibold text-red-950 dark:text-red-200 mb-2">
  Oops! Something went wrong
</h3>
<p className="text-amber-900 dark:text-amber-400 mb-4">{message}</p>
{onRetry && (
  <button
    onClick={onRetry}
    className="px-4 py-2 bg-red-800 hover:bg-red-900 text-white rounded-lg 
             transition-colors duration-200 font-medium"
  >
    Try Again
  </button>
 
        )}
      </div>
    </motion.div>
  );
};

export default ErrorMessage;

