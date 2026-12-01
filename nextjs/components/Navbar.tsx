import Link from "next/link";
import { logout } from "@/app/actions/auth";
import { api } from "@/lib/api";
import { getToken } from "@/lib/session";
import type { User } from "@/lib/types";

export default async function Navbar() {
  let user: User | null = null;

  if (await getToken()) {
    const res = await api<User>("/user");
    if (res.ok) user = res.data;
  }

  return (
    <div className="navbar bg-base-100 shadow-sm px-4">
      <div className="flex-1">
        <Link href="/posts" className="btn btn-ghost text-xl">
          Garuda Posts
        </Link>
      </div>
      <div className="flex items-center gap-2">
        {user ? (
          <>
            <span className="text-sm hidden sm:inline">Halo, {user.name}</span>
            <form action={logout}>
              <button type="submit" className="btn btn-outline btn-sm">
                Sign Out
              </button>
            </form>
          </>
        ) : (
          <>
            <Link href="/login" className="btn btn-ghost btn-sm">
              Sign In
            </Link>
            <Link href="/register" className="btn btn-primary btn-sm">
              Sign Up
            </Link>
          </>
        )}
      </div>
    </div>
  );
}
