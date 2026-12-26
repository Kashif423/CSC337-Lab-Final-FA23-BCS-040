import { notFound } from "next/navigation";
import { login, resource } from "@/lib/api";
import Link from "next/link";
export const dynamic = "force-dynamic";
export default async function ResourcePage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params; if (!/^\d+$/.test(id)) notFound();
  let item; try { const auth = await login("student1", "pass1234"); item = await resource(id, auth.accessToken); } catch (error: unknown) { if ((error as { status?: number }).status === 404) notFound(); throw error; }
  return <article className="rounded-xl bg-white p-8 shadow"><Link href="/resources" className="text-blue-700">← Back to catalogue</Link><h1 className="mt-6 text-4xl font-bold">{item.name}</h1><p className="mt-4 text-slate-600">{item.description}</p><p className="mt-5 font-semibold text-teal-800">{item.availableQuantity} of {item.totalQuantity} available</p><Link href={`/dashboard?equipmentId=${item.id}`} className="mt-7 inline-block rounded bg-teal-700 px-5 py-3 text-white">Request a loan</Link></article>;
}

