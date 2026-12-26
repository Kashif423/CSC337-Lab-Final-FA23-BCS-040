"use client";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { useSession } from "next-auth/react";
import { useSearchParams } from "next/navigation";
import { Suspense, useState } from "react";
import { bookings, createBooking, resources, type Booking } from "@/lib/api";
export function BookingForm({ onSubmit, error }: { onSubmit: (id: number, quantity: number) => void; error: string }) {
  const [validation, setValidation] = useState("");
  return <form onSubmit={event => { event.preventDefault(); const form = new FormData(event.currentTarget); const id = Number(form.get("equipmentId")); const qty = Number(form.get("quantity")); if (!id || qty < 1 || !Number.isInteger(qty)) { setValidation("Choose equipment and enter a positive whole number."); return; } setValidation(""); onSubmit(id, qty); }} className="space-y-4 rounded-xl bg-white p-6 shadow"><h2 className="text-xl font-semibold">Request a loan</h2><label className="block">Equipment ID<input name="equipmentId" type="number" min="1" className="mt-1 w-full rounded border p-2" /></label><label className="block">Quantity<input name="quantity" type="number" min="1" defaultValue="1" className="mt-1 w-full rounded border p-2" /></label>{validation && <p role="alert" className="text-red-700">{validation}</p>}{error && <p role="alert" className="rounded bg-red-50 p-3 text-red-800">{error}</p>}<button className="rounded bg-teal-700 px-5 py-2 text-white">Create booking</button></form>;
}
function DashboardInner() {
  const { data: session } = useSession(); const params = useSearchParams(); const client = useQueryClient(); const [error, setError] = useState("");
  const token = session?.accessToken || "";
  const list = useQuery({ queryKey: ["bookings"], queryFn: () => bookings(token), enabled: !!token });
  const catalogue = useQuery({ queryKey: ["resources"], queryFn: () => resources(token), enabled: !!token });
  const mutation = useMutation({ mutationFn: ({ id, quantity }: { id: number; quantity: number }) => createBooking(token, id, quantity),
    onMutate: async ({ id, quantity }) => { setError(""); await client.cancelQueries({ queryKey: ["bookings"] }); const previous = client.getQueryData<Booking[]>(["bookings"]); const item = catalogue.data?.find(x => x.id === id); client.setQueryData<Booking[]>(["bookings"], old => [{ id: -Date.now(), equipmentId: id, quantity, status: "Pending", createdAt: new Date().toISOString(), equipment: item }, ...(old || [])]); return { previous }; },
    onError: (err, _variables, context) => { client.setQueryData(["bookings"], context?.previous); setError(err.message); },
    onSettled: () => client.invalidateQueries({ queryKey: ["bookings"] }) });
  return <section><h1 className="mb-6 text-3xl font-bold">My loans</h1><div className="grid gap-8 md:grid-cols-[1fr_1.3fr]"><BookingForm error={error} onSubmit={(id, quantity) => mutation.mutate({ id, quantity })} /><div><h2 className="mb-4 text-xl font-semibold">Loan history</h2>{list.isPending && <p>Loading loans…</p>}{list.isError && <p role="alert">Could not load loans: {list.error.message}</p>}{list.data?.length === 0 && <p>No loans yet.</p>}<ul className="space-y-3">{list.data?.map(loan => <li key={loan.id} className="rounded-xl bg-white p-4 shadow"><strong>{loan.equipment?.name || `Equipment #${loan.equipmentId}`}</strong><span className="ml-2 rounded bg-slate-100 px-2 py-1 text-sm">{loan.status}</span><p className="mt-2 text-sm text-slate-600">Quantity: {loan.quantity}</p></li>)}</ul></div></div>{params.get("equipmentId") && <p className="mt-4 text-sm text-slate-600">Selected equipment ID: {params.get("equipmentId")}</p>}</section>;
}
export function Dashboard() { return <Suspense><DashboardInner /></Suspense>; }

