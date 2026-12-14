import Link from "next/link";
import StickyBar from "@/components/StickyBar";
import { getPosts, getPostCategories } from "@/lib/store";

export const metadata = { title: "Blog" };

export const revalidate = 60;

export default async function Blog({ searchParams }: { searchParams: { cat?: string } }) {
  const cats = ["All", ...(await getPostCategories())];
  const cat = searchParams.cat && cats.includes(searchParams.cat) ? searchParams.cat : "All";
  const list = await getPosts(cat);

  return (
    <div className="container-x py-10 pb-32 lg:pb-12">
      <p className="eyebrow">Insights</p>
      <h1 className="h-section mt-1">Land Buying Guides</h1>

      <div className="-mx-4 mt-4 flex gap-2 overflow-x-auto px-4 pb-2 [scrollbar-width:none]">
        {cats.map((c) => (
          <Link key={c} href={c === "All" ? "/blog" : `/blog?cat=${encodeURIComponent(c)}`} aria-current={c === cat ? "true" : undefined}
            className={`flex min-h-[44px] shrink-0 items-center rounded-full border px-5 text-sm font-medium ${c === cat ? "border-emerald-900 bg-emerald-900 text-ivory-50" : "border-emerald-900/25 bg-white"}`}>
            {c}
          </Link>
        ))}
      </div>

      <div className="mt-6 grid gap-5 md:grid-cols-2">
        {list.map((p) => (
          <article key={p.slug} className="rounded-2xl border border-emerald-900/10 bg-white p-5 shadow-luxe">
            <p className="text-xs font-semibold uppercase tracking-wider text-gold-600">{p.category} · {p.readTime}</p>
            <h2 className="mt-2 font-serif text-2xl leading-snug">
              <Link href={`/blog/${p.slug}`} className="hover:text-emerald-700">{p.title}</Link>
            </h2>
            <p className="mt-2 text-sm leading-6 text-ink/70">{p.excerpt}</p>
            <Link href={`/blog/${p.slug}`} className="mt-4 inline-flex min-h-[44px] items-center text-sm font-semibold text-emerald-900 underline">Read article</Link>
          </article>
        ))}
      </div>
      <StickyBar />
    </div>
  );
}
