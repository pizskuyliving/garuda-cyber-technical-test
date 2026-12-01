import Link from "next/link";
import DeleteButton from "@/components/DeleteButton";
import { api } from "@/lib/api";
import { handleApiError } from "@/lib/guard";
import type { Post } from "@/lib/types";

export default async function PostDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;

  const res = await api<{ data: Post }>(`/posts/${id}`);
  handleApiError(res); // 404 -> halaman Not Found
  const post = res.data.data;

  return (
    <article className="card bg-base-100 shadow-md">
      <div className="card-body">
        <Link href="/posts" className="link link-hover text-sm">
          ← Kembali
        </Link>
        <h1 className="card-title text-3xl">{post.title}</h1>
        <p className="text-sm opacity-70">
          oleh {post.author.name} · {new Date(post.created_at).toLocaleString("id-ID")}
          {post.updated_at !== post.created_at && " · diedit"}
        </p>
        <div className="divider my-1" />
        <p className="whitespace-pre-line">{post.content}</p>

        {/* Tombol hanya untuk pemilik. Laravel tetap mengecek lagi (Policy -> 403). */}
        {post.is_owner && (
          <div className="card-actions justify-end mt-4">
            <Link href={`/posts/${post.id}/edit`} className="btn btn-outline btn-sm">
              Edit
            </Link>
            <DeleteButton id={post.id} />
          </div>
        )}
      </div>
    </article>
  );
}
