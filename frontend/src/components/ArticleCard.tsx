import React from 'react';
import { Article } from '../types';
import { Link } from 'react-router-dom';

interface ArticleCardProps {
  article: Article;
}

const ArticleCard: React.FC<ArticleCardProps> = ({ article }) => {
  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
    });
  };

  return (
    <div className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition-shadow duration-300">
      {article.image_url && (
        <div className="h-48 overflow-hidden">
          <img
            src={article.image_url}
            alt={article.title}
            className="w-full h-full object-cover"
            onError={(e) => {
              e.currentTarget.style.display = 'none';
            }}
          />
        </div>
      )}
      <div className="p-5">
        <div className="flex items-center text-sm text-gray-500 mb-2">
          <span className="font-medium text-indigo-600">{article.source.name}</span>
          {article.category && (
            <>
              <span className="mx-2">•</span>
              <span>{article.category.name}</span>
            </>
          )}
          <span className="mx-2">•</span>
          <time>{formatDate(article.published_at)}</time>
        </div>

        <h3 className="text-xl font-bold text-gray-900 mb-2 line-clamp-2">
          {article.title}
        </h3>

        {article.description && (
          <p className="text-gray-600 mb-4 line-clamp-3" dangerouslySetInnerHTML={{__html: article.description}}/>
        )}

        {article.author && (
          <p className="text-sm text-gray-500 mb-4">By {article.author.name}</p>
        )}

        <div className="flex justify-between items-center">
          <a
            href={article.url}
            target="_blank"
            rel="noopener noreferrer"
            className="text-indigo-600 hover:text-indigo-800 font-medium text-sm"
          >
            Read full article →
          </a>
          <Link
            to={`/articles/${article.id}`}
            className="text-gray-600 hover:text-gray-800 text-sm"
          >
            Details
          </Link>
        </div>
      </div>
    </div>
  );
};

export default ArticleCard;
