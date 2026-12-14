import LeadForm from "@/components/LeadForm";
import StickyBar from "@/components/StickyBar";
import { site } from "@/lib/config";

export const metadata = { title: "Contact" };

export default function Contact() {
  return (
    <div className="container-x grid gap-8 py-10 pb-32 lg:grid-cols-2 lg:pb-12">
      <div>
        <p className="eyebrow">Get in touch</p>
        <h1 className="h-section mt-1">Contact SafeSquare</h1>
        <div className="mt-6 space-y-3">
          {site.phones.map((p) => (
            <a key={p} href={site.tel(p)} className="btn btn-dark w-full sm:w-auto">Call {site.phoneDisplay(p)}</a>
          ))}
          <a href={site.waLink()} className="btn btn-wa w-full sm:w-auto">WhatsApp Us</a>
        </div>
        <p className="mt-6 text-sm text-ink/70">{site.city}</p>
      </div>
      <LeadForm kind="callback" title="Request a callback" />
      <StickyBar />
    </div>
  );
}
