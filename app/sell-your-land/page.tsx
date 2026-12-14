import LeadForm from "@/components/LeadForm";
import StickyBar from "@/components/StickyBar";

export const metadata = { title: "Sell Your Land" };

export default function Sell() {
  return (
    <div className="container-x grid gap-8 py-10 pb-32 lg:grid-cols-2 lg:pb-12">
      <div>
        <p className="eyebrow">Land owners</p>
        <h1 className="h-section mt-1">Sell your land with SafeSquare</h1>
        <p className="mt-3 max-w-md leading-7 text-ink/75">
          Share a few details and our team will review your land, verify records and connect you with serious buyers.
        </p>
      </div>
      <LeadForm kind="sell-land" cta="Submit Land Details" />
      <StickyBar />
    </div>
  );
}
