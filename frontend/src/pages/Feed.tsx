import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useAppDispatch, useAppSelector } from '../store/hooks';
import { fetchPersonalizedFeed } from '../features/feed/feedSlice';
import ArticleCard from '../components/ArticleCard';

const Feed: React.FC = () => {
  const dispatch = useAppDispatch();
  const { articles, loading, pagination } = useAppSelector((state) => state.feed);
  const { preferences } = useAppSelector((state) => state.preferences);

  useEffect(() => {
    dispatch(fetchPersonalizedFeed());
  }, [dispatch]);

  const hasPreferences =
    preferences.sources.length > 0 ||
    preferences.categories.length > 0 ||
    preferences.authors.length > 0;

  const handlePageChange = (page: number) => {
    dispatch(fetchPersonalizedFeed(page));
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  if (!hasPreferences) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">
            Set up your personalized feed
          </h2>
          <p className="text-gray-600 mb-6">
            Choose your preferred sources, categories, and authors to get started.
          </p>
          <Link
            to="/preferences"
            className="inline-block px-6 py-3 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700"
          >
            Go to Preferences
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-6">
          <h1 className="text-3xl font-bold text-gray-900">Your Personalized Feed</h1>
          <p className="text-gray-600 mt-2">
            Articles based on your preferences •{' '}
            <Link to="/preferences" className="text-indigo-600 hover:text-indigo-800">
              Edit preferences
            </Link>
          </p>
        </div>

        {loading ? (
          <div className="flex justify-center items-center h-64">
            <div className="text-gray-600">Loading your feed...</div>
          </div>
        ) : articles.length > 0 ? (
          <>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
              {articles.map((article) => (
                <ArticleCard key={article.id} article={article} />
              ))}
            </div>

            {/* Pagination */}
            {pagination.lastPage > 1 && (
              <div className="flex justify-center items-center space-x-2">
                <button
                  onClick={() => handlePageChange(pagination.currentPage - 1)}
                  disabled={pagination.currentPage === 1}
                  className="px-4 py-2 border border-gray-300 rounded-md text-sm font-medium text-gray-700 hover:bg-gray-50 disabled:opacity-50"
                >
                  Previous
                </button>
                <span className="text-sm text-gray-700">
                  Page {pagination.currentPage} of {pagination.lastPage}
                </span>
                <button
                  onClick={() => handlePageChange(pagination.currentPage + 1)}
                  disabled={pagination.currentPage === pagination.lastPage}
                  className="px-4 py-2 border border-gray-300 rounded-md text-sm font-medium text-gray-700 hover:bg-gray-50 disabled:opacity-50"
                >
                  Next
                </button>
              </div>
            )}
          </>
        ) : (
          <div className="text-center text-gray-600 py-12">
            No articles found matching your preferences.
          </div>
        )}
      </div>
    </div>
  );
};

export default Feed;
