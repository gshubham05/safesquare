import Link from "next/link";

export default function NotFound() {
  return (
    <div className="container-x py-24 text-center">
      <h1 className="font-serif text-4xl">Page not found</h1>
      <Link href="/properties" className="btn btn-gold mt-6">Explore Properties</Link>
    </div>
  );
}
