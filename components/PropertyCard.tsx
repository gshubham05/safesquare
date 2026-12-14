import Image from "next/image";
import Link from "next/link";
import type { Property } from "@/lib/data";
import { site } from "@/lib/config";

export default function PropertyCard({ p, priority = false }: { p: Property; priority?: boolean }) {
  return (
    <article className="flex flex-col overflow-hidden rounded-2xl border border-emerald-900/10 bg-white shadow-luxe">
      <Link href={`/properties/${p.slug}`} className="relative block aspect-[4/3] overflow-hidden" aria-label={p.title}>
        <Image
          src={p.images[0]}
          alt={p.title}
          fill
          sizes="(max-width:640px) 100vw, (max-width:1024px) 50vw, 33vw"
          className="object-cover"
          priority={priority}
        />
        <span
          className={`absolute left-3 top-3 rounded-full px-3 py-1 text-xs font-semibold ${
            p.verified ? "bg-gold-400 text-emerald-950" : "bg-white/90 text-ink/70"
          }`}
        >
          {p.verified ? "✓ Verified" : "Verification pending"}
        </span>
      </Link>
      <div className="flex flex-1 flex-col p-4">
        <p className="text-xs font-semibold uppercase tracking-wider text-gold-600">{p.type}</p>
        <h3 className="mt-1 font-serif text-lg leading-snug">{p.title}</h3>
        <p className="mt-1 text-sm text-ink/70">{p.location}</p>
        <div className="mt-3 flex items-end justify-between border-t border-emerald-900/10 pt-3">
          <div>
            <p className="text-[11px] uppercase tracking-wider text-ink/50">Asking price</p>
            <p className="font-serif text-xl text-emerald-900">{p.price}</p>
          </div>
          <div className="text-right">
            <p className="text-[11px] uppercase tracking-wider text-ink/50">Plot area</p>
            <p className="text-sm font-semibold">{p.area}</p>
          </div>
        </div>
        <div className="mt-4 grid grid-cols-2 gap-2">
          <Link href={`/properties/${p.slug}`} className="btn btn-dark !px-3 text-sm">View Details</Link>
          <a
            href={site.waLink(`Hello SafeSquare, I'm interested in: ${p.title} (${p.location}).`)}
            className="btn btn-wa !px-3 text-sm"
          >
            WhatsApp
          </a>
        </div>
      </div>
    </article>
  );
}
