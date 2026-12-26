"use client";
import Link from "next/link";
import { signOut, useSession } from "next-auth/react";
export function Nav() {
  const { data } = useSession();
  return <nav className="flex flex-wrap items-center gap-5 text-sm">
    <Link href="/">Home</Link><Link href="/resources">Equipment</Link><Link href="/dashboard">My loans</Link>
    {data?.user.role === "staff" && <Link href="/staff">Staff</Link>}
    {data ? <button onClick={() => signOut({ callbackUrl: "/" })} className="ml-auto rounded bg-white/15 px-3 py-2">Sign out</button> : <Link className="ml-auto rounded bg-white/15 px-3 py-2" href="/login">Sign in</Link>}
  </nav>;
}

