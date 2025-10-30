<?php

namespace App\Console\Commands;

use App\Services\ArticleService;
use App\Services\NewsScrapers\GuardianScraper;
use App\Services\NewsScrapers\NewsApiScraper;
use App\Services\NewsScrapers\NyTimesScraper;
use Illuminate\Console\Command;

class ScrapeArticles extends Command
{
    protected $signature = 'articles:scrape {source?}';
    protected $description = 'Scrape articles from news APIs';

    private ArticleService $articleService;

    public function __construct(ArticleService $articleService)
    {
        parent::__construct();
        $this->articleService = $articleService;
    }

    public function handle()
    {
        $source = $this->argument('source');

        $scrapers = [
            'newsapi' => NewsApiScraper::class,
            'guardian' => GuardianScraper::class,
            'nytimes' => NyTimesScraper::class,
        ];

        if ($source && !isset($scrapers[$source])) {
            $this->error("Unknown source: {$source}");
            $this->info("Available sources: " . implode(', ', array_keys($scrapers)));
            return 1;
        }

        $sourcesToScrape = $source ? [$source => $scrapers[$source]] : $scrapers;

        foreach ($sourcesToScrape as $sourceName => $scraperClass) {
            $this->info("Scraping from {$sourceName}...");

            try {
                $scraper = new $scraperClass();
                $articles = $scraper->fetchArticles();

                if (empty($articles)) {
                    $this->warn("No articles fetched from {$sourceName}");
                    continue;
                }

                $savedCount = $this->articleService->saveArticles($articles, $sourceName);
                $this->info("✓ Saved {$savedCount} articles from {$sourceName}");
            } catch (\Exception $e) {
                $this->error("Failed to scrape {$sourceName}: {$e->getMessage()}");
            }
        }

        $this->info('Scraping completed!');
        return 0;
    }
}
