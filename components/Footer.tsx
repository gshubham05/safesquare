import Link from "next/link";
import Logo from "./Logo";
import { nav, site } from "@/lib/config";

export default function Footer() {
  return (
    <footer className="bg-emerald-950 pb-28 pt-12 text-ivory-100/80 lg:pb-12">
      <div className="container-x grid gap-10 md:grid-cols-3">
        <div>
          <Logo />
          <p className="mt-4 max-w-xs text-sm leading-6">
            Government land-record verified residential and investment properties in {site.city}.
          </p>
        </div>
        <div>
          <p className="eyebrow !text-gold-400">Explore</p>
          <ul className="mt-3 space-y-1">
            {nav.map((n) => (
              <li key={n.href}>
                <Link href={n.href} className="flex min-h-[40px] items-center text-sm hover:text-gold-300">{n.label}</Link>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <p className="eyebrow !text-gold-400">Contact</p>
          <ul className="mt-3 space-y-1 text-sm">
            {site.phones.map((p) => (
              <li key={p}><a className="flex min-h-[40px] items-center hover:text-gold-300" href={site.tel(p)}>{site.phoneDisplay(p)}</a></li>
            ))}
            <li><a className="flex min-h-[40px] items-center hover:text-gold-300" href={site.waLink()}>WhatsApp chat</a></li>
            <li><a className="flex min-h-[40px] items-center hover:text-gold-300" href={site.instagram} target="_blank" rel="noopener noreferrer">Instagram</a></li>
            <li><a className="flex min-h-[40px] items-center hover:text-gold-300" href={site.youtube} target="_blank" rel="noopener noreferrer">YouTube</a></li>
          </ul>
        </div>
      </div>
      <p className="container-x mt-10 border-t border-white/10 pt-6 text-xs text-ivory-100/50">
        © {new Date().getFullYear()} SafeSquare. All rights reserved.
      </p>
    </footer>
  );
}
