import { getServerSession } from "next-auth";
import { redirect } from "next/navigation";
import { authOptions } from "@/lib/auth";
import { staffBookings } from "@/lib/api";
export const dynamic = "force-dynamic";
export default async function StaffPage() {
  const session = await getServerSession(authOptions);
  if (!session) redirect("/login?callbackUrl=/staff");
  if (session.user.role !== "staff") return <p role="alert">Forbidden: staff access only.</p>;
  let loans; try { loans = await staffBookings(session.accessToken); } catch { return <p role="alert">Could not load staff loans.</p>; }
  return <section><h1 className="text-3xl font-bold">Staff loan queue</h1><ul className="mt-6 space-y-3">{loans.map(x => <li key={x.id} className="rounded bg-white p-4 shadow">Loan #{x.id} · {x.equipment?.name || x.equipmentId} · {x.status}</li>)}</ul></section>;
}

