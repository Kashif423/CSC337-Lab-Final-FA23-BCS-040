import Link from "next/link";
import type { Resource } from "@/lib/api";
export function ResourceCard({ item }: { item: Resource }) {
  return <article className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
    <h2 className="text-xl font-semibold"><Link href={`/resources/${item.id}`} className="hover:underline">{item.name}</Link></h2>
    <p className="mt-2 text-slate-600">{item.description}</p>
    <p className="mt-4 font-medium text-teal-800">{item.availableQuantity} of {item.totalQuantity} available</p>
    <Link href={`/resources/${item.id}`} className="mt-4 inline-block text-blue-700 underline">View details</Link>
  </article>;
}

