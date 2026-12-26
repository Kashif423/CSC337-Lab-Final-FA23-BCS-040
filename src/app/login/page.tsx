"use client";
import { signIn } from "next-auth/react";
import { useSearchParams } from "next/navigation";
import { Suspense, useState } from "react";
function LoginForm() {
  const params = useSearchParams();
  const [error, setError] = useState("");
  async function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault(); setError("");
    const data = new FormData(event.currentTarget);
    const result = await signIn("credentials", { username: data.get("username"), password: data.get("password"), redirect: false });
    if (result?.error) setError("Invalid credentials or API unavailable.");
    else window.location.assign(params.get("callbackUrl") || "/dashboard");
  }
  return <form onSubmit={submit} className="mx-auto max-w-md space-y-5 rounded-xl bg-white p-8 shadow"><h1 className="text-3xl font-bold">Sign in</h1><p className="text-sm text-slate-600">Demo: student1 or staff1, password pass1234</p><label className="block">Username<input name="username" required className="mt-1 w-full rounded border p-2" /></label><label className="block">Password<input name="password" type="password" required className="mt-1 w-full rounded border p-2" /></label>{error && <p role="alert" className="text-red-700">{error}</p>}<button className="rounded bg-teal-700 px-5 py-2 text-white">Sign in</button></form>;
}
export default function LoginPage() { return <Suspense><LoginForm /></Suspense>; }

