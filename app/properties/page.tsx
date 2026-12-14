import Link from "next/link";
import PropertyCard from "@/components/PropertyCard";
import StickyBar from "@/components/StickyBar";
import { properties } from "@/lib/data";

export const metadata = { title: "Properties" };
const PAGE_SIZE = 6;
const types = ["All", "Residential", "Investment", "Agricultural", "Commercial"];

export default function Properties({ searchParams }: { searchParams: { type?: string; page?: string; q?: string } }) {
  const type = searchParams.type && types.includes(searchParams.type) ? searchParams.type : "All";
  const q = (searchParams.q || "").trim().toLowerCase();
  const page = Math.max(1, Number(searchParams.page) || 1);

  const filtered = properties.filter(
    (p) => (type === "All" || p.type === type) && (!q || (p.title + p.location).toLowerCase().includes(q))
  );
  const pages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const list = filtered.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);
  const href = (o: Record<string, string>) => {
    const sp = new URLSearchParams({ ...(type !== "All" ? { type } : {}), ...(q ? { q } : {}), ...o });
    return `/properties?${sp.toString()}`;
  };

  return (
    <div className="container-x py-10 pb-28 lg:pb-12">
      <p className="eyebrow">Browse</p>
      <h1 className="h-section mt-1">Verified Properties</h1>

      <form action="/properties" className="mt-6 flex gap-2" role="search">
        {type !== "All" && <input type="hidden" name="type" value={type} />}
        <label htmlFor="q" className="sr-only">Search by location</label>
        <input id="q" name="q" defaultValue={searchParams.q} className="field" placeholder="Search location, e.g. Raipur" />
        <button className="btn btn-dark shrink-0">Search</button>
      </form>

      <div className="-mx-4 mt-4 flex gap-2 overflow-x-auto px-4 pb-2 [scrollbar-width:none]" role="group" aria-label="Filter by type">
        {types.map((t) => (
          <Link
            key={t}
            href={`/properties?${new URLSearchParams({ ...(t !== "All" ? { type: t } : {}), ...(q ? { q } : {}) })}`}
            aria-current={t === type ? "true" : undefined}
            className={`flex min-h-[44px] shrink-0 items-center rounded-full border px-5 text-sm font-medium ${
              t === type ? "border-emerald-900 bg-emerald-900 text-ivory-50" : "border-emerald-900/25 bg-white"
            }`}
          >
            {t}
          </Link>
        ))}
      </div>

      {list.length === 0 ? (
        <p className="mt-10 text-ink/70">No properties match your search.</p>
      ) : (
        <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {list.map((p, i) => <PropertyCard key={p.slug} p={p} priority={i === 0} />)}
        </div>
      )}

      {pages > 1 && (
        <nav className="mt-8 flex items-center justify-center gap-3" aria-label="Pagination">
          {page > 1 && <Link className="btn btn-outline-dark" href={href({ page: String(page - 1) })}>Previous</Link>}
          <span className="text-sm">Page {page} of {pages}</span>
          {page < pages && <Link className="btn btn-outline-dark" href={href({ page: String(page + 1) })}>Next</Link>}
        </nav>
      )}
      <StickyBar />
    </div>
  );
}
