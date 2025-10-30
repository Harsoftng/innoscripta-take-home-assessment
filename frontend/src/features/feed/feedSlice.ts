import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import api from '../../services/api';
import { Article, PaginatedResponse } from '../../types';

interface FeedState {
  articles: Article[];
  pagination: {
    currentPage: number;
    lastPage: number;
    perPage: number;
    total: number;
  };
  loading: boolean;
  error: string | null;
}

const initialState: FeedState = {
  articles: [],
  pagination: {
    currentPage: 1,
    lastPage: 1,
    perPage: 20,
    total: 0,
  },
  loading: false,
  error: null,
};

export const fetchPersonalizedFeed = createAsyncThunk(
  'feed/fetch',
  async (page: number = 1) => {
    const response = await api.get<PaginatedResponse<Article>>(`/feed?page=${page}`);
    return response.data;
  }
);

const feedSlice = createSlice({
  name: 'feed',
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchPersonalizedFeed.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchPersonalizedFeed.fulfilled, (state, action) => {
        state.loading = false;
        state.articles = action.payload.data;
        state.pagination = {
          currentPage: action.payload.current_page,
          lastPage: action.payload.last_page,
          perPage: action.payload.per_page,
          total: action.payload.total,
        };
      })
      .addCase(fetchPersonalizedFeed.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message || 'Failed to fetch personalized feed';
      });
  },
});

export default feedSlice.reducer;
