import { site } from "@/lib/config";

export default function StickyBar({ text }: { text?: string }) {
  return (
    <div
      className="fixed inset-x-0 bottom-0 z-30 border-t border-gold-500/30 bg-emerald-950/95 px-3 pt-2 backdrop-blur lg:hidden"
      style={{ paddingBottom: "max(0.5rem, env(safe-area-inset-bottom))" }}
    >
      <div className="mx-auto grid max-w-md grid-cols-2 gap-2">
        <a href={site.tel(site.phones[0])} className="btn btn-gold !min-h-[46px]">Call Now</a>
        <a href={site.waLink(text)} className="btn btn-wa !min-h-[46px]">WhatsApp</a>
      </div>
    </div>
  );
}
