import Link from "next/link";
import PropertyCard from "@/components/PropertyCard";
import HeroMotion from "@/components/HeroMotion";
import LeadForm from "@/components/LeadForm";
import StickyBar from "@/components/StickyBar";
import { getFeatured, getVideos } from "@/lib/store";
import VideoCard from "@/components/VideoCard";
import { site } from "@/lib/config";

const trust = [
  { t: "Record verified", d: "Every listing is checked against government land records." },
  { t: "Clear title", d: "Ownership documents reviewed before a plot goes live." },
  { t: "Site visits", d: "Visit with our team and see the land in person." },
];

export const revalidate = 60;

export default async function Home() {
  const [featured, videos] = await Promise.all([getFeatured(3), getVideos(6)]);
  return (
    <>
      <section className="relative overflow-hidden bg-gradient-to-b from-emerald-950 via-emerald-900 to-emerald-800 text-ivory-50">
        <div aria-hidden className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-gold-500/15 blur-3xl" />
        <div className="container-x relative py-12 sm:py-20 lg:py-28">
          <HeroMotion>
            <p data-h className="eyebrow !text-gold-400">Dehradun · Uttarakhand</p>
            <h1 data-h className="h-display mt-3 max-w-2xl">
              Find <span className="text-gold-400">Verified Land</span> in Dehradun.
            </h1>
            <p data-h className="mt-4 max-w-xl text-base leading-7 text-ivory-100/80 sm:text-lg">
              Explore residential and investment properties with government land-record verification.
            </p>
            <div data-h className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Link href="/properties" className="btn btn-gold">Explore Properties</Link>
              <a href={site.waLink()} className="btn btn-wa">WhatsApp Us</a>
            </div>
          </HeroMotion>
        </div>
      </section>

      <section className="container-x py-12">
        <div className="grid gap-4 sm:grid-cols-3">
          {trust.map((x) => (
            <div key={x.t} className="rounded-2xl border border-gold-500/30 bg-ivory-50 p-5">
              <p className="font-serif text-xl text-emerald-900">✓ {x.t}</p>
              <p className="mt-1 text-sm text-ink/70">{x.d}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="container-x pb-12">
        <div className="mb-6 flex items-end justify-between">
          <div>
            <p className="eyebrow">Featured</p>
            <h2 className="h-section mt-1">Handpicked Properties</h2>
          </div>
          <Link href="/properties" className="min-h-[44px] content-center text-sm font-semibold text-emerald-900 underline">View all</Link>
        </div>
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {featured.map((p, i) => (
            <PropertyCard key={p.slug} p={p} priority={i === 0} />
          ))}
        </div>
      </section>

      {videos.length > 0 && (
        <section className="pb-12">
          <div className="container-x mb-6 flex items-end justify-between">
            <div>
              <p className="eyebrow">Watch</p>
              <h2 className="h-section mt-1">Land Tours &amp; Tips</h2>
            </div>
            <Link href="/videos" className="min-h-[44px] content-center text-sm font-semibold text-emerald-900 underline">All videos</Link>
          </div>
          <ul className="flex snap-x snap-mandatory gap-4 overflow-x-auto px-4 pb-3 [scrollbar-width:none] sm:px-6 lg:mx-auto lg:max-w-6xl lg:px-8 [&::-webkit-scrollbar]:hidden">
            {videos.map((v) => (
              <li key={v.id} className="w-[62vw] max-w-[240px] shrink-0 snap-start">
                <VideoCard v={v} />
              </li>
            ))}
          </ul>
          <div className="container-x mt-4 flex flex-col gap-3 sm:flex-row">
            <a href={site.instagram} target="_blank" rel="noopener noreferrer" className="btn btn-dark">Follow on Instagram</a>
            <a href={site.youtube} target="_blank" rel="noopener noreferrer" className="btn btn-outline-dark">Subscribe on YouTube</a>
          </div>
        </section>
      )}

      <section className="bg-emerald-950 py-12 text-ivory-50">
        <div className="container-x grid gap-8 lg:grid-cols-2 lg:items-center">
          <div>
            <p className="eyebrow !text-gold-400">Talk to us</p>
            <h2 className="h-section mt-1">Get a free callback</h2>
            <p className="mt-3 max-w-md text-ivory-100/75">Tell us what you're looking for and our team will call you back.</p>
          </div>
          <div className="text-ink"><LeadForm kind="callback" /></div>
        </div>
      </section>
      <div className="h-16 lg:hidden" />
      <StickyBar />
    </>
  );
}
