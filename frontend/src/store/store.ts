import { configureStore } from '@reduxjs/toolkit';
import authReducer from '../features/auth/authSlice';
import articlesReducer from '../features/articles/articlesSlice';
import preferencesReducer from '../features/preferences/preferencesSlice';
import feedReducer from '../features/feed/feedSlice';

export const store = configureStore({
  reducer: {
    auth: authReducer,
    articles: articlesReducer,
    preferences: preferencesReducer,
    feed: feedReducer,
  },
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
