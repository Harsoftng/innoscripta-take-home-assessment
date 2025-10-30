# NewsPulse - News Aggregator Platform

A modern news aggregation platform built with Laravel and React, allowing users to browse articles from multiple sources and create personalized news feeds based on their preferences.

## Features

- **User Authentication**: Secure registration and login using Laravel Sanctum
- **Article Aggregation**: Scrapes articles from NewsAPI, The Guardian, and New York Times
- **Advanced Search & Filtering**: Search articles by keyword, date range, source, category, and author
- **Personalized Feed**: Customize your news feed based on preferred sources, categories, and authors
- **Responsive Design**: Mobile-friendly interface built with Tailwind CSS
- **RESTful API**: Clean API architecture following Laravel best practices

## Tech Stack

### Backend
- Laravel 8
- MySQL 8.0
- Redis (for caching and queues)
- Laravel Sanctum (authentication)
- Guzzle HTTP Client (API scraping)

### Frontend
- React 18 with TypeScript
- Redux Toolkit (state management)
- React Router v6
- Axios (API calls)
- Tailwind CSS

### DevOps
- Docker & Docker Compose
- Nginx

## Prerequisites

- Docker Desktop
- API Keys for news sources (see Configuration section)

## Getting Started

### 1. Clone the Repository

```bash
git clone <repository-url>
cd innoscripta-take-home-assessment
```

### 2. Configure Environment Variables

**Backend (.env):**
```bash
cd backend
cp .env.example .env
```

Edit `backend/.env` and add your API keys:
```env
DB_DATABASE=newspulse
DB_USERNAME=newspulse_user
DB_PASSWORD=secret

NEWSAPI_KEY=your_newsapi_key_here
GUARDIAN_API_KEY=your_guardian_key_here
NYTIMES_API_KEY=your_nytimes_key_here
```

**Frontend (.env):**
```bash
cd frontend
echo "REACT_APP_API_URL=http://localhost:8000/api" > .env
```

### 3. Start Services with Docker

From the project root:
```bash
docker-compose up -d
```

This will start:
- MySQL (port 3306)
- Redis (port 6379)
- Laravel Backend (port 8000)
- React Frontend (port 3000)

### 4. Set Up the Database

```bash
# Access the backend container
docker exec -it newspulse_backend bash

# Run migrations
php artisan migrate

# Generate application key (if not already set)
php artisan key:generate

# Exit container
exit
```

### 5. Scrape Initial Articles

```bash
docker exec -it newspulse_backend php artisan articles:scrape
```

This will fetch articles from all configured sources. You can also scrape from specific sources:
```bash
php artisan articles:scrape newsapi
php artisan articles:scrape guardian
php artisan articles:scrape nytimes
```

### 6. Access the Application

- **Frontend**: http://localhost:3000
- **Backend API**: http://localhost:8000/api

## API Documentation

### Authentication Endpoints

- `POST /api/register` - Register new user
- `POST /api/login` - Login user
- `POST /api/logout` - Logout user (auth required)
- `GET /api/me` - Get current user (auth required)

### Article Endpoints

- `GET /api/articles` - List all articles with filtering
  - Query params: `search`, `sources`, `categories`, `authors`, `from_date`, `to_date`, `page`
- `GET /api/articles/{id}` - Get single article

### Personalized Feed (Auth Required)

- `GET /api/feed` - Get personalized feed based on user preferences

### Preferences (Auth Required)

- `GET /api/preferences` - Get user preferences
- `POST /api/preferences` - Add preference
  - Body: `{ "type": "source|category|author", "id": number }`
- `DELETE /api/preferences/{type}/{id}` - Remove preference
- `GET /api/preferences/options` - Get available sources, categories, and authors

## Development

### Running Artisan Commands

```bash
docker exec -it newspulse_backend php artisan <command>
```

### Accessing Logs

```bash
# Backend logs
docker logs newspulse_backend

# Frontend logs
docker logs newspulse_frontend

# Database logs
docker logs newspulse_db
```

### Running Tests

```bash
# Backend tests
docker exec -it newspulse_backend php artisan test

# Frontend tests
cd frontend && npm test
```

## Project Structure

```
.
├── backend/                 # Laravel application
│   ├── app/
│   │   ├── Console/
│   │   │   └── Commands/    # Artisan commands
│   │   ├── Http/
│   │   │   └── Controllers/ # API controllers
│   │   ├── Models/          # Eloquent models
│   │   └── Services/        # Business logic & scrapers
│   ├── database/
│   │   └── migrations/      # Database migrations
│   └── routes/
│       └── api.php          # API routes
│
├── frontend/                # React application
│   ├── src/
│   │   ├── components/      # Reusable components
│   │   ├── features/        # Redux slices
│   │   ├── pages/           # Page components
│   │   ├── services/        # API service layer
│   │   ├── store/           # Redux store config
│   │   └── types/           # TypeScript types
│   └── public/
│
└── docker-compose.yml       # Docker orchestration
```

## Troubleshooting

### Database Connection Issues

If you see database connection errors, ensure MySQL is fully started:
```bash
docker-compose logs mysql
```

Wait for "ready for connections" message, then retry migrations.

### Permission Issues (Laravel)

```bash
docker exec -it newspulse_backend chmod -R 775 storage bootstrap/cache
docker exec -it newspulse_backend chown -R www-data:www-data storage bootstrap/cache
```

### Frontend Not Connecting to Backend

Verify `REACT_APP_API_URL` in `frontend/.env` matches your backend URL.

## Future Improvements

- Add article bookmarking/favorites
- Implement full-text search with Elasticsearch
- Add email notifications for new articles matching preferences
- Improve feed algorithm with ML-based recommendations
- Add article sentiment analysis
- Implement RSS feed export

## License

This project is part of a technical assessment.

## API Key Setup

### NewsAPI
1. Visit https://newsapi.org/
2. Sign up for a free account
3. Copy your API key to `NEWSAPI_KEY` in `.env`

### The Guardian
1. Visit https://open-platform.theguardian.com/
2. Register for an API key
3. Copy to `GUARDIAN_API_KEY` in `.env`

### New York Times
1. Visit https://developer.nytimes.com/
2. Create an account and get an API key
3. Copy to `NYTIMES_API_KEY` in `.env`
