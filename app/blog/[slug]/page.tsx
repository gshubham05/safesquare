import Link from "next/link";
import { notFound } from "next/navigation";
import StickyBar from "@/components/StickyBar";
import { posts } from "@/lib/data";
import { site } from "@/lib/config";

export function generateStaticParams() {
  return posts.map((p) => ({ slug: p.slug }));
}

export function generateMetadata({ params }: { params: { slug: string } }) {
  const p = posts.find((x) => x.slug === params.slug);
  return { title: p?.title ?? "Blog", description: p?.excerpt };
}

export default function Post({ params }: { params: { slug: string } }) {
  const post = posts.find((x) => x.slug === params.slug);
  if (!post) notFound();
  const related = posts.filter((p) => p.slug !== post.slug).slice(0, 2);
  const shareUrl = `${site.url}/blog/${post.slug}`;

  return (
    <article className="container-x max-w-3xl py-10 pb-32 lg:pb-12">
      <p className="eyebrow">{post.category} · {post.readTime} read</p>
      <h1 className="mt-2 font-serif text-3xl leading-tight sm:text-5xl">{post.title}</h1>
      <p className="mt-3 text-ink/60">{new Date(post.date).toLocaleDateString("en-IN", { dateStyle: "long" })}</p>

      <nav aria-label="Table of contents" className="mt-6 rounded-2xl border border-gold-500/40 bg-ivory-50 p-4">
        <p className="text-xs font-semibold uppercase tracking-wider text-gold-600">In this article</p>
        <ol className="mt-2 list-decimal space-y-1 pl-5">
          {post.sections.map((s) => (
            <li key={s.id}><a href={`#${s.id}`} className="inline-flex min-h-[36px] items-center text-sm text-emerald-900 underline">{s.heading}</a></li>
          ))}
        </ol>
      </nav>

      <div className="prose-safe mt-6">
        {post.sections.map((s) => (
          <section key={s.id}>
            <h2 id={s.id}>{s.heading}</h2>
            {s.body.map((para, i) => <p key={i}>{para}</p>)}
          </section>
        ))}
      </div>

      <div className="mt-8 flex flex-wrap gap-2">
        <a className="btn btn-outline-dark !min-h-[44px] text-sm" target="_blank" rel="noopener noreferrer"
          href={`https://wa.me/?text=${encodeURIComponent(post.title + " " + shareUrl)}`}>Share on WhatsApp</a>
        <a className="btn btn-outline-dark !min-h-[44px] text-sm" target="_blank" rel="noopener noreferrer"
          href={`https://twitter.com/intent/tweet?url=${encodeURIComponent(shareUrl)}&text=${encodeURIComponent(post.title)}`}>Share on X</a>
      </div>

      <div className="mt-10 rounded-2xl bg-emerald-950 p-6 text-ivory-50">
        <p className="font-serif text-2xl">Looking for verified land?</p>
        <p className="mt-1 text-sm text-ivory-100/75">Talk to our team on WhatsApp or browse listings.</p>
        <div className="mt-4 flex flex-col gap-3 sm:flex-row">
          <Link href="/properties" className="btn btn-gold">Explore Properties</Link>
          <a href={site.waLink()} className="btn btn-wa">WhatsApp Us</a>
        </div>
      </div>

      {related.length > 0 && (
        <section className="mt-10">
          <h2 className="font-serif text-2xl">Related articles</h2>
          <ul className="mt-3 space-y-2">
            {related.map((r) => (
              <li key={r.slug}><Link href={`/blog/${r.slug}`} className="inline-flex min-h-[44px] items-center text-emerald-900 underline">{r.title}</Link></li>
            ))}
          </ul>
        </section>
      )}
      <StickyBar />
    </article>
  );
}
