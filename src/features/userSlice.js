import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";

// Async thunk to fetch GitHub user
export const fetchGithubUser = createAsyncThunk(
  "user/fetchGithubUser",
  async (username) => {
    const response = await fetch(`https://api.github.com/users/${username}`);
    return response.json();
  }
);

const userSlice = createSlice({
  name: "user",
  initialState: {
    data: null,
    loading: false,
    error: null,
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchGithubUser.pending, (state) => {
        state.loading = true;
      })
      .addCase(fetchGithubUser.fulfilled, (state, action) => {
        state.loading = false;
        state.data = action.payload;
      })
      .addCase(fetchGithubUser.rejected, (state) => {
        state.loading = false;
        state.error = "Error fetching user";
      });
  },
});

export default userSlice.reducer;
