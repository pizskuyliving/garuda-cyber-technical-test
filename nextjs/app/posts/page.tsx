import Link from "next/link";
import DeleteButton from "@/components/DeleteButton";
import Pagination from "@/components/Pagination";
import { api } from "@/lib/api";
import { handleApiError } from "@/lib/guard";
import type { Paginated, Post } from "@/lib/types";

export default async function PostsPage({
  searchParams,
}: {
  searchParams: Promise<{ page?: string }>;
}) {
  const { page } = await searchParams;
  const current = Math.max(1, Number(page) || 1);

  // Pagination dilakukan di server Laravel: kita hanya minta halaman ke-N
  const res = await api<Paginated<Post>>(`/posts?page=${current}`);
  handleApiError(res);
  const { data: posts, meta } = res.data;

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold">Semua Post</h1>
        <Link href="/posts/new" className="btn btn-primary">
          + Buat Post
        </Link>
      </div>

      {posts.length === 0 ? (
        <div className="card bg-base-100">
          <div className="card-body items-center text-center">
            <p>Belum ada post. Jadilah yang pertama!</p>
          </div>
        </div>
      ) : (
        <div className="space-y-4">
          {posts.map((post) => (
            <div key={post.id} className="card bg-base-100 shadow-sm">
              <div className="card-body">
                <Link href={`/posts/${post.id}`} className="card-title link link-hover">
                  {post.title}
                </Link>
                <p className="text-sm opacity-70">
                  oleh {post.author.name} · {new Date(post.created_at).toLocaleString("id-ID")}
                </p>
                <p className="line-clamp-2">{post.content}</p>
                <div className="card-actions justify-end">
                  <Link href={`/posts/${post.id}`} className="btn btn-ghost btn-sm">
                    Detail
                  </Link>
                  {post.is_owner && (
                    <>
                      <Link href={`/posts/${post.id}/edit`} className="btn btn-outline btn-sm">
                        Edit
                      </Link>
                      <DeleteButton id={post.id} />
                    </>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      <div className="flex flex-col items-center gap-2">
        <Pagination current={meta.current_page} last={meta.last_page} />
        <p className="text-sm opacity-70">
          Menampilkan {meta.from ?? 0}–{meta.to ?? 0} dari {meta.total} post
        </p>
      </div>
    </div>
  );
}
