import React, { useEffect } from 'react';
import { useAppDispatch, useAppSelector } from '../store/hooks';
import {
  fetchPreferences,
  fetchAvailableOptions,
  addPreference,
  removePreference,
} from '../features/preferences/preferencesSlice';

const Preferences: React.FC = () => {
  const dispatch = useAppDispatch();
  const { preferences, availableOptions, loading } = useAppSelector(
    (state) => state.preferences
  );

  useEffect(() => {
    dispatch(fetchPreferences());
    dispatch(fetchAvailableOptions());
  }, [dispatch]);

  const handleTogglePreference = (
    type: 'source' | 'category' | 'author',
    id: number,
    isSelected: boolean
  ) => {
    if (isSelected) {
      dispatch(removePreference({ type, id })).then(() => {
        dispatch(fetchPreferences());
      });
    } else {
      dispatch(addPreference({ type, id })).then(() => {
        dispatch(fetchPreferences());
      });
    }
  };

  const isSelected = (type: 'source' | 'category' | 'author', id: number): boolean => {
    const _type = type === 'category' ? 'categorie' : type;
    const key = `${_type}s` as 'sources' | 'categories' | 'authors';
    console.log({preferences, key});
    return preferences[key]?.some((item) => item.id === id);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-8">Your Preferences</h1>

        {loading ? (
          <div className="text-center py-12">Loading preferences...</div>
        ) : (
          <div className="space-y-8">
            {/* Sources */}
            <div className="bg-white rounded-lg shadow p-6">
              <h2 className="text-xl font-bold text-gray-900 mb-4">News Sources</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3">
                {availableOptions.sources.map((source) => {
                  const selected = isSelected('source', source.id);
                  return (
                    <button
                      key={source.id}
                      onClick={() => handleTogglePreference('source', source.id, selected)}
                      className={`px-4 py-2 rounded-lg border-2 transition-colors ${
                        selected
                          ? 'border-indigo-600 bg-indigo-50 text-indigo-700'
                          : 'border-gray-300 bg-white text-gray-700 hover:border-indigo-400'
                      }`}
                    >
                      {source.name}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Categories */}
            <div className="bg-white rounded-lg shadow p-6">
              <h2 className="text-xl font-bold text-gray-900 mb-4">Categories</h2>
              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3">
                {availableOptions.categories.map((category) => {
                  const selected = isSelected('category', category.id);
                  return (
                    <button
                      key={category.id}
                      onClick={() => handleTogglePreference('category', category.id, selected)}
                      className={`px-4 py-2 rounded-lg border-2 transition-colors ${
                        selected
                          ? 'border-indigo-600 bg-indigo-50 text-indigo-700'
                          : 'border-gray-300 bg-white text-gray-700 hover:border-indigo-400'
                      }`}
                    >
                      {category.name}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Authors */}
            <div className="bg-white rounded-lg shadow p-6">
              <h2 className="text-xl font-bold text-gray-900 mb-4">Authors</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3">
                {availableOptions.authors.map((author) => {
                  const selected = isSelected('author', author.id);
                  return (
                    <button
                      key={author.id}
                      onClick={() => handleTogglePreference('author', author.id, selected)}
                      className={`px-4 py-2 rounded-lg border-2 transition-colors text-left ${
                        selected
                          ? 'border-indigo-600 bg-indigo-50 text-indigo-700'
                          : 'border-gray-300 bg-white text-gray-700 hover:border-indigo-400'
                      }`}
                    >
                      {author.name}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default Preferences;
