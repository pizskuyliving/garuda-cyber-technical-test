<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Http\Requests\StorePostRequest;
use App\Http\Requests\UpdatePostRequest;
use App\Http\Resources\PostResource;
use App\Models\Post;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Resources\Json\AnonymousResourceCollection;
use Illuminate\Support\Facades\Gate;

class PostController extends Controller
{
    /**
     * GET /api/posts?page=1
     * Daftar post, 10 per halaman (pagination di server).
     */
    public function index(): AnonymousResourceCollection
    {
        $posts = Post::with('user')   // ambil data penulis sekaligus (hindari N+1 query)
            ->latest()                // urutkan dari yang terbaru
            ->paginate(10);           // LIMIT 10 OFFSET (page-1)*10

        return PostResource::collection($posts); // 200 + data, links, meta
    }

    /**
     * POST /api/posts
     */
    public function store(StorePostRequest $request): JsonResponse
    {
        // user_id diisi otomatis dari user yang login lewat relasi posts().
        $post = $request->user()->posts()->create($request->validated());

        return (new PostResource($post->load('user')))
            ->response()
            ->setStatusCode(201); // 201 Created
    }

    /**
     * GET /api/posts/{post}
     * Kalau id tidak ada, Laravel otomatis membalas 404 (route model binding).
     */
    public function show(Post $post): PostResource
    {
        return new PostResource($post->load('user'));
    }

    /**
     * PUT /api/posts/{post}
     */
    public function update(UpdatePostRequest $request, Post $post): PostResource
    {
        // Hak akses (PostPolicy::update) sudah dicek di UpdatePostRequest::authorize().
        // Bukan pemilik -> 403 Forbidden, sebelum kode ini dijalankan.
        $post->update($request->validated());

        return new PostResource($post->load('user')); // 200 OK
    }

    /**
     * DELETE /api/posts/{post}
     */
    public function destroy(Post $post): JsonResponse
    {
        Gate::authorize('delete', $post); // bukan pemilik -> 403

        $post->delete();

        return response()->json([
            'message' => 'Post berhasil dihapus',
        ]); // 200 OK
    }
}
