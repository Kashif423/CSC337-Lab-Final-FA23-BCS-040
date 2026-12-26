"use client";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { Suspense } from "react";
import { ResourceCard } from "@/components/resource-card";
import type { Resource } from "@/lib/api";
function CatalogueInner({ items }: { items: Resource[] }) {
  const params = useSearchParams();
  const q = params.get("q") || "";
  const current = Math.max(1, Number(params.get("page")) || 1);
  const filtered = items.filter(x => `${x.name} ${x.description}`.toLowerCase().includes(q.toLowerCase()));
  const limit = 6; const totalPages = Math.max(1, Math.ceil(filtered.length / limit));
  const visible = filtered.slice((current - 1) * limit, current * limit);
  return <section><h1 className="text-3xl font-bold">Equipment catalogue</h1><p className="mt-2 text-slate-600">Search lab equipment and check availability.</p><form className="my-6 flex gap-2"><input name="q" defaultValue={q} aria-label="Search equipment" placeholder="Search equipment" className="w-full rounded border bg-white p-3" /><button className="rounded bg-teal-700 px-5 text-white">Search</button></form><div className="grid gap-5 md:grid-cols-2">{visible.map(item => <ResourceCard key={item.id} item={item} />)}</div>{!visible.length && <p>No equipment found.</p>}<div className="mt-8 flex gap-4">{current > 1 && <Link href={`/resources?q=${encodeURIComponent(q)}&page=${current - 1}`}>Previous</Link>}<span>Page {current} of {totalPages}</span>{current < totalPages && <Link href={`/resources?q=${encodeURIComponent(q)}&page=${current + 1}`}>Next</Link>}</div></section>;
}
export function Catalogue({ items }: { items: Resource[] }) { return <Suspense><CatalogueInner items={items} /></Suspense>; }

