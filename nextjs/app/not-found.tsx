import Link from "next/link";

export default function NotFound() {
  return (
    <div className="text-center py-16">
      <h1 className="text-4xl font-bold">404</h1>
      <p className="py-4">Data yang kamu cari tidak ditemukan.</p>
      <Link href="/posts" className="btn btn-primary">
        Kembali ke daftar post
      </Link>
    </div>
  );
}
