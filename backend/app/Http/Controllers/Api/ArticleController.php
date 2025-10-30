<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Article;
use Illuminate\Http\Request;

class ArticleController extends Controller
{
    public function index(Request $request)
    {
        $query = Article::with(['source', 'category', 'author'])
            ->recent();

        // Search by keyword
        if ($request->has('search') && !empty($request->search)) {
            $query->search($request->search);
        }

        // Filter by date range
        if ($request->has('from_date')) {
            $query->where('published_at', '>=', $request->from_date);
        }

        if ($request->has('to_date')) {
            $query->where('published_at', '<=', $request->to_date);
        }

        // Filter by source
        if ($request->has('sources')) {
            $sourceIds = is_array($request->sources)
                ? $request->sources
                : explode(',', $request->sources);
            $query->bySource($sourceIds);
        }

        // Filter by category
        if ($request->has('categories')) {
            $categoryIds = is_array($request->categories)
                ? $request->categories
                : explode(',', $request->categories);
            $query->byCategory($categoryIds);
        }

        // Filter by author
        if ($request->has('authors')) {
            $authorIds = is_array($request->authors)
                ? $request->authors
                : explode(',', $request->authors);
            $query->byAuthor($authorIds);
        }

        return $query->paginate($request->get('per_page', 20));
    }

    public function show($id)
    {
        $article = Article::with(['source', 'category', 'author'])
            ->findOrFail($id);

        return response()->json($article);
    }
}
