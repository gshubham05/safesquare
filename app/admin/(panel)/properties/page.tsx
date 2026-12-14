import Link from "next/link";
import { adminProperties } from "@/lib/store";
import { deleteProperty, toggleVerified } from "@/lib/actions";
import { ConfirmButton } from "@/components/AdminUi";

export default async function AdminProperties() {
  const list = await adminProperties();
  return (
    <div>
      <div className="flex items-center justify-between gap-3">
        <h1 className="font-serif text-3xl">Properties</h1>
        <Link href="/admin/properties/new" className="btn btn-gold !min-h-[44px]">+ Add</Link>
      </div>

      {list.length === 0 ? (
        <p className="mt-6 text-ink/60">No properties yet. Tap “Add” to create one, or import sample data from the dashboard.</p>
      ) : (
        <ul className="mt-4 grid gap-3 md:grid-cols-2">
          {list.map((p) => (
            <li key={p.id} className="overflow-hidden rounded-2xl border border-emerald-900/10 bg-white">
              <div className="flex gap-3 p-3">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={p.images?.[0] || "/img/plot-1.svg"} alt="" className="h-20 w-24 shrink-0 rounded-lg object-cover" />
                <div className="min-w-0">
                  <p className="line-clamp-2 font-medium leading-snug">{p.title}</p>
                  <p className="truncate text-xs text-ink/60">{p.location}</p>
                  <p className="mt-1 text-sm font-semibold text-emerald-900">{p.price} · {p.area}</p>
                </div>
              </div>
              <div className="flex items-center gap-2 border-t border-emerald-900/10 bg-ivory-50 p-2">
                <span className={`rounded-full px-3 py-1 text-xs font-semibold ${p.verified ? "bg-gold-400 text-emerald-950" : "bg-ink/10 text-ink/70"}`}>
                  {p.verified ? "✓ Verified" : "Unverified"}
                </span>
                <form action={toggleVerified} className="ml-auto">
                  <input type="hidden" name="id" value={p.id} />
                  <button className="min-h-[44px] rounded-lg px-3 text-sm font-medium text-emerald-900 underline">{p.verified ? "Unverify" : "Verify"}</button>
                </form>
                <Link href={`/admin/properties/${p.id}`} className="flex min-h-[44px] items-center rounded-lg px-3 text-sm font-medium text-emerald-900 underline">Edit</Link>
                <form action={deleteProperty}>
                  <input type="hidden" name="id" value={p.id} />
                  <ConfirmButton message="Delete this property?" className="min-h-[44px] rounded-lg px-3 text-sm font-medium text-red-700">Delete</ConfirmButton>
                </form>
              </div>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
