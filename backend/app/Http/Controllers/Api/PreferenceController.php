<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Author;
use App\Models\Category;
use App\Models\Source;
use App\Models\UserPreference;
use Illuminate\Http\Request;

class PreferenceController extends Controller
{
    public function index(Request $request)
    {
        $user = $request->user();

        $preferences = [
            'sources' => $user->preferredSources,
            'categories' => $user->preferredCategories,
            'authors' => $user->preferredAuthors,
        ];

        return response()->json($preferences);
    }

    public function store(Request $request)
    {
        $request->validate([
            'type' => 'required|in:source,category,author',
            'id' => 'required|integer',
        ]);

        $user = $request->user();

        // Validate that the resource exists
        $this->validatePreferenceExists($request->type, $request->id);

        UserPreference::firstOrCreate([
            'user_id' => $user->id,
            'preference_type' => $request->type,
            'preference_id' => $request->id,
        ]);

        return response()->json([
            'message' => 'Preference added successfully'
        ], 201);
    }

    public function destroy(Request $request, $type, $id)
    {
        $user = $request->user();

        UserPreference::where('user_id', $user->id)
            ->where('preference_type', $type)
            ->where('preference_id', $id)
            ->delete();

        return response()->json([
            'message' => 'Preference removed successfully'
        ]);
    }

    public function getOptions()
    {
        return response()->json([
            'sources' => Source::where('is_active', true)->get(),
            'categories' => Category::all(),
            'authors' => Author::take(50)->get(), // Limit authors for performance
        ]);
    }

    private function validatePreferenceExists($type, $id)
    {
        $models = [
            'source' => Source::class,
            'category' => Category::class,
            'author' => Author::class,
        ];

        $model = $models[$type] ?? null;

        if (!$model || !$model::find($id)) {
            abort(404, "The specified {$type} does not exist");
        }
    }
}
