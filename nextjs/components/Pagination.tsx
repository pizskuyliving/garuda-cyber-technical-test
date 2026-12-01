import Link from "next/link";

export default function Pagination({ current, last }: { current: number; last: number }) {
  if (last <= 1) return null;

  const pages = Array.from({ length: last }, (_, i) => i + 1);

  return (
    <div className="join">
      <Link
        href={`/posts?page=${current - 1}`}
        className={`join-item btn ${current === 1 ? "btn-disabled" : ""}`}
        aria-disabled={current === 1}
      >
        «
      </Link>
      {pages.map((page) => (
        <Link
          key={page}
          href={`/posts?page=${page}`}
          className={`join-item btn ${page === current ? "btn-active btn-primary" : ""}`}
        >
          {page}
        </Link>
      ))}
      <Link
        href={`/posts?page=${current + 1}`}
        className={`join-item btn ${current === last ? "btn-disabled" : ""}`}
        aria-disabled={current === last}
      >
        »
      </Link>
    </div>
  );
}
