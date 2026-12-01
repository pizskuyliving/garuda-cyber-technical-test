import Link from "next/link";
import { updatePost } from "@/app/actions/posts";
import PostForm from "@/components/PostForm";
import { api } from "@/lib/api";
import { handleApiError } from "@/lib/guard";
import type { Post } from "@/lib/types";

export default async function EditPostPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;

  const res = await api<{ data: Post }>(`/posts/${id}`);
  handleApiError(res);
  const post = res.data.data;

  if (!post.is_owner) {
    return (
      <div role="alert" className="alert alert-warning">
        <span>Kamu tidak berhak mengedit post ini (403).</span>
        <Link href={`/posts/${post.id}`} className="btn btn-sm">
          Kembali
        </Link>
      </div>
    );
  }

  // bind: "mengunci" id post sebagai argumen pertama updatePost
  return <PostForm action={updatePost.bind(null, post.id)} post={post} />;
}
