import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import api from '../../services/api';
import { Source, Category, Author, UserPreferences } from '../../types';

interface PreferencesState {
  preferences: UserPreferences;
  availableOptions: {
    sources: Source[];
    categories: Category[];
    authors: Author[];
  };
  loading: boolean;
  error: string | null;
}

const initialState: PreferencesState = {
  preferences: {
    sources: [],
    categories: [],
    authors: [],
  },
  availableOptions: {
    sources: [],
    categories: [],
    authors: [],
  },
  loading: false,
  error: null,
};

export const fetchPreferences = createAsyncThunk(
  'preferences/fetch',
  async () => {
    const response = await api.get<UserPreferences>('/preferences');
    return response.data;
  }
);

export const fetchAvailableOptions = createAsyncThunk(
  'preferences/fetchOptions',
  async () => {
    const response = await api.get('/preferences/options');
    return response.data;
  }
);

export const addPreference = createAsyncThunk(
  'preferences/add',
  async ({ type, id }: { type: 'source' | 'category' | 'author'; id: number }) => {
    await api.post('/preferences', { type, id });
    return { type, id };
  }
);

export const removePreference = createAsyncThunk(
  'preferences/remove',
  async ({ type, id }: { type: 'source' | 'category' | 'author'; id: number }) => {
    await api.delete(`/preferences/${type}/${id}`);
    return { type, id };
  }
);

const preferencesSlice = createSlice({
  name: 'preferences',
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchPreferences.pending, (state) => {
        state.loading = true;
      })
      .addCase(fetchPreferences.fulfilled, (state, action) => {
        state.loading = false;
        state.preferences = action.payload;
      })
      .addCase(fetchPreferences.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message || 'Failed to fetch preferences';
      })
      .addCase(fetchAvailableOptions.fulfilled, (state, action) => {
        state.availableOptions = action.payload;
      })
      .addCase(addPreference.fulfilled, (state, action) => {
        // Re-fetch preferences after adding
      })
      .addCase(removePreference.fulfilled, (state, action) => {
        // Re-fetch preferences after removing
      });
  },
});

export default preferencesSlice.reducer;
