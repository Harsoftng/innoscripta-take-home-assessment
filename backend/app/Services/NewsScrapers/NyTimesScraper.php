<?php

namespace App\Services\NewsScrapers;

use Illuminate\Support\Facades\Http;
use Illuminate\Support\Facades\Log;

class NyTimesScraper implements NewsScraperInterface
{
    private string $apiKey;
    private string $baseUrl = 'https://api.nytimes.com/svc';

    public function __construct()
    {
        $this->apiKey = config('services.nytimes.key');
    }

    public function fetchArticles(array $params = []): array
    {
        try {
            // Using Article Search API
            $response = Http::get("{$this->baseUrl}/search/v2/articlesearch.json", [
                'api-key' => $this->apiKey,
                'sort' => 'newest',
                'page' => 0,
            ]);

            if ($response->successful()) {
                $data = $response->json();
                return $this->transformArticles($data['response']['docs'] ?? []);
            }

            Log::error('NYTimes API request failed', [
                'status' => $response->status(),
            ]);

            return [];
        } catch (\Exception $e) {
            Log::error('NYTimes scraper error', [
                'message' => $e->getMessage(),
            ]);
            return [];
        }
    }

    private function transformArticles(array $articles): array
    {
        return array_map(function ($article) {
            $imageUrl = null;
            if (!empty($article['multimedia'])) {
                $imageUrl = 'https://www.nytimes.com/' . $article['multimedia'][0]['url'];
            }

            return [
                'title' => $article['headline']['main'] ?? '',
                'description' => $article['abstract'] ?? '',
                'content' => $article['lead_paragraph'] ?? '',
                'url' => $article['web_url'] ?? '',
                'image_url' => $imageUrl,
                'published_at' => $article['pub_date'] ?? now(),
                'author_name' => $article['byline']['original'] ?? 'New York Times',
                'source_name' => 'New York Times',
                'category_name' => $article['section_name'] ?? null,
                'external_id' => $article['_id'] ?? md5($article['web_url'] ?? ''),
            ];
        }, $articles);
    }

    public function getSourceName(): string
    {
        return 'nytimes';
    }
}
