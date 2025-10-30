<?php

namespace App\Services\NewsScrapers;

interface NewsScraperInterface
{
    /**
     * Fetch articles from the news API
     *
     * @param array $params Query parameters like category, date, etc
     * @return array
     */
    public function fetchArticles(array $params = []): array;

    /**
     * Get the source name
     *
     * @return string
     */
    public function getSourceName(): string;
}
