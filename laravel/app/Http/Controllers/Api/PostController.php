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
     * GET /api/posts?page=N
     */
    public function index(): AnonymousResourceCollection
    {
        $posts = Post::with('user') // eager load untuk menghindari N+1 query
            ->latest()
            ->latest('id') // urutan stabil jika created_at sama
            ->paginate(10);

        return PostResource::collection($posts);
    }

    /**
     * POST /api/posts
     */
    public function store(StorePostRequest $request): JsonResponse
    {
        // Pemilik diambil dari token, bukan dari input (user_id tidak fillable).
        $post = $request->user()->posts()->create($request->validated());

        return (new PostResource($post->load('user')))
            ->response()
            ->setStatusCode(201);
    }

    /**
     * GET /api/posts/{post}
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
        // Otorisasi (PostPolicy::update) dilakukan di UpdatePostRequest::authorize().
        $post->update($request->validated());

        return new PostResource($post->load('user'));
    }

    /**
     * DELETE /api/posts/{post}
     */
    public function destroy(Post $post): JsonResponse
    {
        Gate::authorize('delete', $post);

        $post->delete();

        return response()->json([
            'message' => 'Post berhasil dihapus',
        ]);
    }
}
