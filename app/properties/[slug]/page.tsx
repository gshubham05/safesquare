import { notFound } from "next/navigation";
import Gallery from "@/components/Gallery";
import LeadForm from "@/components/LeadForm";
import StickyBar from "@/components/StickyBar";
import { properties } from "@/lib/data";
import { site } from "@/lib/config";

export function generateStaticParams() {
  return properties.map((p) => ({ slug: p.slug }));
}

export function generateMetadata({ params }: { params: { slug: string } }) {
  const p = properties.find((x) => x.slug === params.slug);
  return { title: p?.title ?? "Property" };
}

export default function PropertyDetail({ params }: { params: { slug: string } }) {
  const p = properties.find((x) => x.slug === params.slug);
  if (!p) notFound();

  const facts = [
    ["Price", p.price],
    ["Area", p.area],
    ["Type", p.type],
    ["Verification", p.verified ? "✓ Verified" : "In progress"],
  ];

  return (
    <div className="container-x py-6 pb-32 lg:py-10">
      <div className="grid gap-8 lg:grid-cols-[1.4fr_1fr]">
        <div>
          <Gallery images={p.images} alt={p.title} />
          <h1 className="mt-5 font-serif text-3xl leading-tight">{p.title}</h1>
          <p className="mt-1 text-ink/70">{p.location}</p>

          <dl className="mt-5 grid grid-cols-2 gap-3">
            {facts.map(([k, v]) => (
              <div key={k} className="rounded-xl border border-emerald-900/10 bg-white p-3">
                <dt className="text-[11px] uppercase tracking-wider text-ink/50">{k}</dt>
                <dd className="mt-0.5 font-semibold text-emerald-900">{v}</dd>
              </div>
            ))}
          </dl>

          <section className="mt-8">
            <h2 className="font-serif text-2xl">About this property</h2>
            <p className="mt-2 leading-7 text-ink/80">{p.description}</p>
          </section>

          <section className="mt-8 rounded-2xl border border-gold-500/40 bg-ivory-50 p-5">
            <h2 className="font-serif text-2xl">Verification &amp; documents</h2>
            <p className="mt-1 text-sm text-ink/70">
              {p.verified ? "Land records have been verified against government records." : "Verification is currently in progress."}
            </p>
            <ul className="mt-3 space-y-2">
              {p.documents.map((d) => (
                <li key={d} className="flex items-center gap-2 text-sm"><span className="text-gold-600">✓</span>{d}</li>
              ))}
            </ul>
          </section>

          <section className="mt-8">
            <h2 className="font-serif text-2xl">Location</h2>
            <div className="mt-3 aspect-[4/3] overflow-hidden rounded-2xl border border-emerald-900/10">
              <iframe
                title={`Map of ${p.location}`}
                loading="lazy"
                className="h-full w-full"
                src={`https://www.google.com/maps?q=${encodeURIComponent(p.mapQuery)}&output=embed`}
              />
            </div>
          </section>
        </div>

        <aside id="visit" className="lg:sticky lg:top-24 lg:self-start">
          <LeadForm kind="site-visit" propertyTitle={p.title} title="Request a site visit" cta="Book Site Visit" />
          <a href={site.waLink(`Hello SafeSquare, I'm interested in: ${p.title}.`)} className="btn btn-wa mt-4 hidden w-full lg:flex">
            WhatsApp about this plot
          </a>
        </aside>
      </div>
      <StickyBar text={`Hello SafeSquare, I'm interested in: ${p.title}.`} />
    </div>
  );
}
