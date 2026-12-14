import Link from "next/link";
import { adminStats } from "@/lib/store";
import { dbEnabled } from "@/lib/db";
import { importSample } from "@/lib/actions";

export default async function Dashboard({ searchParams }: { searchParams: { error?: string } }) {
  const stats = await adminStats();

  if (!stats) {
    return (
      <div className="rounded-2xl border border-red-300 bg-red-50 p-5">
        <h1 className="font-serif text-2xl text-red-900">Database not connected</h1>
        <p className="mt-2 text-sm text-red-900/80">
          {dbEnabled
            ? "MONGODB_URI is set but the connection failed. Check the connection string and that your MongoDB network access allows the server."
            : "Add MONGODB_URI to your environment variables and redeploy. Until then the public site shows sample data."}
        </p>
      </div>
    );
  }

  const cards = [
    { label: "Properties", value: stats.properties, sub: `${stats.verified} verified`, href: "/admin/properties" },
    { label: "New leads", value: stats.newLeads, sub: `${stats.totalLeads} total`, href: "/admin/leads?status=new" },
    { label: "Blog posts", value: stats.posts, sub: "articles", href: "/admin/blog" },
    { label: "Videos", value: stats.videos, sub: "reels & shorts", href: "/admin/videos" },
  ];
  const empty = stats.properties + stats.posts + stats.videos === 0;

  return (
    <div className="space-y-6">
      {searchParams.error === "nodb" && <p className="rounded-xl bg-red-50 p-3 text-sm text-red-800">Database is not connected.</p>}
      <h1 className="font-serif text-3xl">Dashboard</h1>

      {empty && (
        <form action={importSample} className="rounded-2xl border border-gold-500/40 bg-ivory-50 p-4">
          <p className="text-sm">Your database is empty. Import the sample properties, blog posts and videos to start editing, or add your own.</p>
          <button className="btn btn-gold mt-3 w-full sm:w-auto">Import sample data</button>
        </form>
      )}

      <div className="grid grid-cols-2 gap-3 md:grid-cols-4">
        {cards.map((c) => (
          <Link key={c.label} href={c.href} className="rounded-2xl border border-emerald-900/10 bg-white p-4 shadow-luxe">
            <p className="text-xs uppercase tracking-wider text-ink/50">{c.label}</p>
            <p className="mt-1 font-serif text-4xl text-emerald-900">{c.value}</p>
            <p className="text-xs text-ink/60">{c.sub}</p>
          </Link>
        ))}
      </div>

      <div className="grid gap-3 sm:grid-cols-3">
        <Link href="/admin/properties/new" className="btn btn-gold">+ Add property</Link>
        <Link href="/admin/blog/new" className="btn btn-dark">+ Write article</Link>
        <Link href="/admin/videos" className="btn btn-outline-dark">+ Add video</Link>
      </div>

      <section>
        <h2 className="font-serif text-xl">Recent requests</h2>
        {stats.recent.length === 0 ? (
          <p className="mt-2 text-sm text-ink/60">No requests yet.</p>
        ) : (
          <ul className="mt-3 space-y-2">
            {stats.recent.map((l) => (
              <li key={l.id} className="flex items-center justify-between gap-3 rounded-xl border border-emerald-900/10 bg-white p-3">
                <div className="min-w-0">
                  <p className="truncate font-medium">{l.name}</p>
                  <p className="truncate text-xs text-ink/60">{l.kind} · {l.propertyTitle || l.interest || l.location || "—"}</p>
                </div>
                <a href={`tel:+91${l.phone}`} className="btn btn-dark !min-h-[40px] shrink-0 !px-4 text-sm">Call</a>
              </li>
            ))}
          </ul>
        )}
        <Link href="/admin/leads" className="mt-3 inline-flex min-h-[44px] items-center text-sm font-semibold underline">All leads →</Link>
      </section>
    </div>
  );
}
