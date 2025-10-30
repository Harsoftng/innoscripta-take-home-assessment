<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Article extends Model
{
    use HasFactory;

    protected $fillable = [
        'source_id',
        'category_id',
        'author_id',
        'title',
        'description',
        'content',
        'url',
        'image_url',
        'external_id',
        'published_at',
    ];

    protected $casts = [
        'published_at' => 'datetime',
    ];

    public function source()
    {
        return $this->belongsTo(Source::class);
    }

    public function category()
    {
        return $this->belongsTo(Category::class);
    }

    public function author()
    {
        return $this->belongsTo(Author::class);
    }

    // Query scopes
    public function scopeRecent($query)
    {
        return $query->orderBy('published_at', 'desc');
    }

    public function scopeBySource($query, $sourceIds)
    {
        return $query->whereIn('source_id', (array) $sourceIds);
    }

    public function scopeByCategory($query, $categoryIds)
    {
        return $query->whereIn('category_id', (array) $categoryIds);
    }

    public function scopeByAuthor($query, $authorIds)
    {
        return $query->whereIn('author_id', (array) $authorIds);
    }

    public function scopeSearch($query, $keyword)
    {
        return $query->whereFullText(['title', 'description', 'content'], $keyword);
    }
}
