<?php

namespace App\Services\NewsScrapers;

use Illuminate\Support\Facades\Http;
use Illuminate\Support\Facades\Log;

class GuardianScraper implements NewsScraperInterface
{
    private string $apiKey;
    private string $baseUrl = 'https://content.guardianapis.com';

    public function __construct()
    {
        $this->apiKey = config('services.guardian.key');
    }

    public function fetchArticles(array $params = []): array
    {
        try {
            $response = Http::get("{$this->baseUrl}/search", [
                'api-key' => $this->apiKey,
                'show-fields' => 'thumbnail,body,byline',
                'page-size' => $params['per_page'] ?? 50,
                'order-by' => 'newest',
                'from-date' => $params['from'] ?? now()->subDays(7)->toDateString(),
            ]);

            if ($response->successful()) {
                $data = $response->json();
                return $this->transformArticles($data['response']['results'] ?? []);
            }

            Log::error('Guardian API request failed', [
                'status' => $response->status(),
            ]);

            return [];
        } catch (\Exception $e) {
            Log::error('Guardian scraper error', [
                'message' => $e->getMessage(),
            ]);
            return [];
        }
    }

    private function transformArticles(array $articles): array
    {
        return array_map(function ($article) {
            $fields = $article['fields'] ?? [];

            return [
                'title' => $article['webTitle'] ?? '',
                'description' => substr($fields['body'] ?? '', 0, 300),
                'content' => $fields['body'] ?? '',
                'url' => $article['webUrl'] ?? '',
                'image_url' => $fields['thumbnail'] ?? null,
                'published_at' => $article['webPublicationDate'] ?? now(),
                'author_name' => $fields['byline'] ?? 'The Guardian',
                'source_name' => 'The Guardian',
                'category_name' => $article['sectionName'] ?? null,
                'external_id' => $article['id'] ?? md5($article['webUrl'] ?? ''),
            ];
        }, $articles);
    }

    public function getSourceName(): string
    {
        return 'guardian';
    }
}
