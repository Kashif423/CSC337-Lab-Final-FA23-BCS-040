import Link from "next/link";
export default function NotFound() { return <section><h1 className="text-3xl font-bold">Equipment not found</h1><p className="mt-3">That equipment ID does not exist.</p><Link href="/resources" className="mt-5 inline-block text-blue-700 underline">Back to catalogue</Link></section>; }

