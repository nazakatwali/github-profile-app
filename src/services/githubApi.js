import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";

/**
 * GitHub API service using RTK Query
 * Provides endpoints for fetching user profile and repositories
 */
export const githubApi = createApi({
  reducerPath: "githubApi",
  baseQuery: fetchBaseQuery({
    baseUrl: "https://api.github.com/",
    // Add headers for better rate limiting (optional, but recommended)
    prepareHeaders: (headers) => {
      headers.set("Accept", "application/vnd.github.v3+json");
      return headers;
    },
  }),
  endpoints: (builder) => ({
    /**
     * Fetch GitHub user profile by username
     * @param {string} username - GitHub username
     * @returns {Promise} User profile data
     */
    getUser: builder.query({
      query: (username) => {
        if (!username || username.trim() === "") {
          throw new Error("Username is required");
        }
        return `users/${username.trim()}`;
      },
    }),
    /**
     * Fetch user repositories by username
     * @param {string} username - GitHub username
     * @returns {Promise} Array of user repositories
     */
    getUserRepos: builder.query({
      query: (username) => {
        if (!username || username.trim() === "") {
          throw new Error("Username is required");
        }
        return `users/${username.trim()}/repos?sort=updated&per_page=10`;
      },
    }),
  }),
});

// Export hooks for usage in functional components
export const { useGetUserQuery, useGetUserReposQuery } = githubApi;
