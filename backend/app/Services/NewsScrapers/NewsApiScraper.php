<?php

namespace App\Services\NewsScrapers;

use Illuminate\Support\Facades\Http;
use Illuminate\Support\Facades\Log;

class NewsApiScraper implements NewsScraperInterface
{
    private string $apiKey;
    private string $baseUrl = 'https://newsapi.org/v2';

    public function __construct()
    {
        $this->apiKey = config('services.newsapi.key');
    }

    public function fetchArticles(array $params = []): array
    {
        try {
            $response = Http::get("{$this->baseUrl}/everything", [
                'apiKey' => $this->apiKey,
                'language' => 'en',
                'sortBy' => 'publishedAt',
                'pageSize' => $params['per_page'] ?? 100,
                'q' => $params['query'] ?? 'technology', // Default query
                'from' => $params['from'] ?? now()->subDays(7)->toDateString(),
            ]);

            if ($response->successful()) {
                $data = $response->json();
                return $this->transformArticles($data['articles'] ?? []);
            }

            Log::error('NewsAPI request failed', [
                'status' => $response->status(),
                'body' => $response->body(),
            ]);

            return [];
        } catch (\Exception $e) {
            Log::error('NewsAPI scraper error', [
                'message' => $e->getMessage(),
            ]);
            return [];
        }
    }

    private function transformArticles(array $articles): array
    {
        return array_map(function ($article) {
            return [
                'title' => $article['title'] ?? '',
                'description' => $article['description'] ?? '',
                'content' => $article['content'] ?? '',
                'url' => $article['url'] ?? '',
                'image_url' => $article['urlToImage'] ?? null,
                'published_at' => $article['publishedAt'] ?? now(),
                'author_name' => $article['author'] ?? 'Unknown',
                'source_name' => $article['source']['name'] ?? 'NewsAPI',
                'external_id' => md5($article['url'] ?? ''),
            ];
        }, $articles);
    }

    public function getSourceName(): string
    {
        return 'newsapi';
    }
}
