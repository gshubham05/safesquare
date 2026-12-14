import Link from "next/link";
import { adminLeads } from "@/lib/store";
import { deleteLead, setLeadStatus } from "@/lib/actions";
import { ConfirmButton } from "@/components/AdminUi";

const kinds = [
  { v: "", l: "All" },
  { v: "callback", l: "Callbacks" },
  { v: "site-visit", l: "Site visits" },
  { v: "sell-land", l: "Land for sale" },
];
const statuses = [
  { v: "", l: "Any status" },
  { v: "new", l: "New" },
  { v: "contacted", l: "Contacted" },
  { v: "closed", l: "Closed" },
];
const kindLabel: Record<string, string> = { callback: "Callback", "site-visit": "Site visit", "sell-land": "Land for sale" };

export default async function AdminLeads({ searchParams }: { searchParams: { kind?: string; status?: string } }) {
  const kind = searchParams.kind || "";
  const status = searchParams.status || "";
  const leads = await adminLeads(kind || undefined, status || undefined);
  const href = (k: string, s: string) => `/admin/leads?${new URLSearchParams({ ...(k ? { kind: k } : {}), ...(s ? { status: s } : {}) })}`;

  const chip = (on: boolean) =>
    `flex min-h-[44px] shrink-0 items-center rounded-full border px-4 text-sm font-medium ${on ? "border-emerald-900 bg-emerald-900 text-ivory-50" : "border-emerald-900/25 bg-white"}`;

  return (
    <div>
      <h1 className="font-serif text-3xl">Leads &amp; requests</h1>
      <div className="-mx-4 mt-3 flex gap-2 overflow-x-auto px-4 pb-1 [scrollbar-width:none]">
        {kinds.map((k) => <Link key={k.v} href={href(k.v, status)} className={chip(k.v === kind)}>{k.l}</Link>)}
      </div>
      <div className="-mx-4 mt-2 flex gap-2 overflow-x-auto px-4 pb-1 [scrollbar-width:none]">
        {statuses.map((s) => <Link key={s.v} href={href(kind, s.v)} className={chip(s.v === status)}>{s.l}</Link>)}
      </div>

      {leads.length === 0 ? (
        <p className="mt-6 text-ink/60">No requests found.</p>
      ) : (
        <ul className="mt-4 grid gap-3 md:grid-cols-2">
          {leads.map((l) => (
            <li key={l.id} className="rounded-2xl border border-emerald-900/10 bg-white p-4">
              <div className="flex items-start justify-between gap-2">
                <div className="min-w-0">
                  <p className="truncate text-lg font-semibold">{l.name}</p>
                  <p className="text-sm text-ink/70">{l.phone}</p>
                </div>
                <span className={`shrink-0 rounded-full px-3 py-1 text-xs font-semibold ${l.status === "new" ? "bg-gold-400 text-emerald-950" : l.status === "contacted" ? "bg-emerald-900/15 text-emerald-900" : "bg-ink/10 text-ink/60"}`}>
                  {l.status}
                </span>
              </div>
              <p className="mt-2 text-xs font-semibold uppercase tracking-wider text-gold-600">{kindLabel[l.kind]}</p>
              <p className="text-sm text-ink/80">
                {[l.propertyTitle, l.interest, l.location, l.area, l.time].filter(Boolean).join(" · ") || "—"}
              </p>
              <p className="mt-1 text-xs text-ink/50">{new Date(l.createdAt).toLocaleString("en-IN", { dateStyle: "medium", timeStyle: "short", timeZone: "Asia/Kolkata" })}</p>

              <div className="mt-3 grid grid-cols-2 gap-2">
                <a href={`tel:+91${l.phone}`} className="btn btn-dark !min-h-[44px] text-sm">Call</a>
                <a href={`https://wa.me/91${l.phone}?text=${encodeURIComponent(`Hello ${l.name}, this is SafeSquare regarding your request.`)}`} className="btn btn-wa !min-h-[44px] text-sm">WhatsApp</a>
              </div>

              <div className="mt-2 flex items-center gap-1">
                {(["new", "contacted", "closed"] as const).filter((s) => s !== l.status).map((s) => (
                  <form key={s} action={setLeadStatus}>
                    <input type="hidden" name="id" value={l.id} />
                    <input type="hidden" name="status" value={s} />
                    <button className="min-h-[44px] rounded-lg px-3 text-sm font-medium text-emerald-900 underline">Mark {s}</button>
                  </form>
                ))}
                <form action={deleteLead} className="ml-auto">
                  <input type="hidden" name="id" value={l.id} />
                  <ConfirmButton message="Delete this request?" className="min-h-[44px] px-3 text-sm font-medium text-red-700">Delete</ConfirmButton>
                </form>
              </div>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
