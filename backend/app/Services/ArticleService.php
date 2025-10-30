<?php

namespace App\Services;

use App\Models\Article;
use App\Models\Author;
use App\Models\Category;
use App\Models\Source;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Log;
use Illuminate\Support\Str;

class ArticleService
{
    /**
     * Save articles from scraped data
     */
    public function saveArticles(array $articles, string $apiSource): int
    {
        $savedCount = 0;

        foreach ($articles as $articleData) {
            try {
                DB::beginTransaction();

                // Get or create source
                $source = $this->getOrCreateSource($articleData, $apiSource);

                // Get or create author
                $author = null;
                if (!empty($articleData['author_name'])) {
                    $author = $this->getOrCreateAuthor($articleData['author_name']);
                }

                // Get or create category
                $category = null;
                if (!empty($articleData['category_name'])) {
                    $category = $this->getOrCreateCategory($articleData['category_name']);
                }

                // Create or update article
                Article::updateOrCreate(
                    ['url' => $articleData['url']],
                    [
                        'source_id' => $source->id,
                        'category_id' => $category ? $category->id : null,
                        'author_id' => $author ? $author->id : null,
                        'title' => $articleData['title'],
                        'description' => $articleData['description'] ?? null,
                        'content' => $articleData['content'] ?? null,
                        'image_url' => $articleData['image_url'] ?? null,
                        'external_id' => $articleData['external_id'] ?? null,
                        'published_at' => $articleData['published_at'],
                    ]
                );

                $savedCount++;
                DB::commit();
            } catch (\Exception $e) {
                DB::rollBack();
                Log::error('Failed to save article', [
                    'title' => $articleData['title'] ?? 'Unknown',
                    'error' => $e->getMessage(),
                ]);
            }
        }

        return $savedCount;
    }

    private function getOrCreateSource(array $articleData, string $apiSource): Source
    {
        return Source::firstOrCreate(
            ['name' => $articleData['source_name']],
            [
                'api_source' => $apiSource,
                'is_active' => true,
            ]
        );
    }

    private function getOrCreateAuthor(string $authorName): Author
    {
        $slug = Str::slug($authorName);

        return Author::firstOrCreate(
            ['slug' => $slug],
            ['name' => $authorName]
        );
    }

    private function getOrCreateCategory(string $categoryName): Category
    {
        $slug = Str::slug($categoryName);

        return Category::firstOrCreate(
            ['slug' => $slug],
            ['name' => $categoryName]
        );
    }
}
