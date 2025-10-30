import { createSlice, createAsyncThunk, PayloadAction } from '@reduxjs/toolkit';
import api from '../../services/api';
import { Article, PaginatedResponse, ArticleFilters } from '../../types';

interface ArticlesState {
  articles: Article[];
  currentArticle: Article | null;
  filters: ArticleFilters;
  pagination: {
    currentPage: number;
    lastPage: number;
    perPage: number;
    total: number;
  };
  loading: boolean;
  error: string | null;
}

const initialState: ArticlesState = {
  articles: [],
  currentArticle: null,
  filters: {
    search: '',
    sources: [],
    categories: [],
    authors: [],
    page: 1,
    per_page: 20,
  },
  pagination: {
    currentPage: 1,
    lastPage: 1,
    perPage: 20,
    total: 0,
  },
  loading: false,
  error: null,
};

export const fetchArticles = createAsyncThunk(
  'articles/fetchArticles',
  async (filters: ArticleFilters) => {
    const params = new URLSearchParams();

    if (filters.search) params.append('search', filters.search);
    if (filters.from_date) params.append('from_date', filters.from_date);
    if (filters.to_date) params.append('to_date', filters.to_date);
    if (filters.sources?.length) params.append('sources', filters.sources.join(','));
    if (filters.categories?.length) params.append('categories', filters.categories.join(','));
    if (filters.authors?.length) params.append('authors', filters.authors.join(','));
    if (filters.page) params.append('page', filters.page.toString());
    if (filters.per_page) params.append('per_page', filters.per_page.toString());

    const response = await api.get<PaginatedResponse<Article>>(`/articles?${params}`);
    return response.data;
  }
);

export const fetchArticleById = createAsyncThunk(
  'articles/fetchArticleById',
  async (id: number) => {
    const response = await api.get<Article>(`/articles/${id}`);
    return response.data;
  }
);

const articlesSlice = createSlice({
  name: 'articles',
  initialState,
  reducers: {
    setFilters: (state, action: PayloadAction<Partial<ArticleFilters>>) => {
      state.filters = { ...state.filters, ...action.payload };
    },
    clearFilters: (state) => {
      state.filters = initialState.filters;
    },
    setPage: (state, action: PayloadAction<number>) => {
      state.filters.page = action.payload;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchArticles.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchArticles.fulfilled, (state, action) => {
        state.loading = false;
        state.articles = action.payload.data;
        state.pagination = {
          currentPage: action.payload.current_page,
          lastPage: action.payload.last_page,
          perPage: action.payload.per_page,
          total: action.payload.total,
        };
      })
      .addCase(fetchArticles.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message || 'Failed to fetch articles';
      })
      .addCase(fetchArticleById.pending, (state) => {
        state.loading = true;
      })
      .addCase(fetchArticleById.fulfilled, (state, action) => {
        state.loading = false;
        state.currentArticle = action.payload;
      })
      .addCase(fetchArticleById.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message || 'Failed to fetch article';
      });
  },
});

export const { setFilters, clearFilters, setPage } = articlesSlice.actions;
export default articlesSlice.reducer;
