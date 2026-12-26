import { unstable_cache } from "next/cache";
import { login, resources } from "@/lib/api";
import { Catalogue } from "./catalogue";
export const revalidate = 60;
const getCatalogue = unstable_cache(async () => {
  const auth = await login("student1", "pass1234");
  return resources(auth.accessToken);
}, ["equipment-catalogue"], { revalidate: 60 });
export default async function ResourcesPage() {
  try { return <Catalogue items={await getCatalogue()} />; }
  catch { return <section><h1 className="text-3xl font-bold">Equipment catalogue</h1><p role="alert" className="mt-4">Equipment is unavailable. Check the API connection.</p></section>; }
}

