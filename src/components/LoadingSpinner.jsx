import { motion } from "framer-motion";

/**
 * LoadingSpinner Component
 * Displays an animated loading spinner with optional message
 * @param {string} message - Optional loading message to display
 */
const LoadingSpinner = ({ message = "Loading..." }) => {
  return (
    <motion.div
      className="flex flex-col items-center justify-center py-12"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
    >
      <div className="relative w-16 h-16 mb-4">
        <motion.div
          className="absolute inset-0 border-4 border-primary-200 dark:border-primary-800 rounded-full"
          animate={{ rotate: 360 }}
          transition={{
            duration: 1,
            repeat: Infinity,
            ease: "linear",
          }}
        />
        <motion.div
          className="absolute inset-0 border-4 border-transparent border-t-primary-600 dark:border-t-primary-400 rounded-full"
          animate={{ rotate: 360 }}
          transition={{
            duration: 1,
            repeat: Infinity,
            ease: "linear",
          }}
        />
      </div>
      <p className="text-gray-600 dark:text-gray-400 font-medium">{message}</p>
    </motion.div>
  );
};

export default LoadingSpinner;

