<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Article;
use Illuminate\Http\Request;

class FeedController extends Controller
{
    public function index(Request $request)
    {
        $user = $request->user();

        // Get user preferences
        $preferredSources = $user->preferredSources->pluck('id')->toArray();
        $preferredCategories = $user->preferredCategories->pluck('id')->toArray();
        $preferredAuthors = $user->preferredAuthors->pluck('id')->toArray();

        $query = Article::with(['source', 'category', 'author'])
            ->recent();

        // If user has preferences, build personalized feed
        if (!empty($preferredSources) || !empty($preferredCategories) || !empty($preferredAuthors)) {
            $query->where(function ($q) use ($preferredSources, $preferredCategories, $preferredAuthors) {
                if (!empty($preferredSources)) {
                    $q->orWhereIn('source_id', $preferredSources);
                }
                if (!empty($preferredCategories)) {
                    $q->orWhereIn('category_id', $preferredCategories);
                }
                if (!empty($preferredAuthors)) {
                    $q->orWhereIn('author_id', $preferredAuthors);
                }
            });
        }

        return $query->paginate($request->get('per_page', 20));
    }
}
