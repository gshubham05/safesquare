import { notFound } from "next/navigation";
import Link from "next/link";
import { adminProperty } from "@/lib/store";
import { saveProperty } from "@/lib/actions";
import { ImageUploader } from "@/components/AdminUi";

const types = ["Residential", "Investment", "Agricultural", "Commercial"];

export default async function PropertyForm({ params, searchParams }: { params: { id: string }; searchParams: { error?: string } }) {
  const isNew = params.id === "new";
  const p = isNew ? null : await adminProperty(params.id);
  if (!isNew && !p) notFound();

  return (
    <div className="mx-auto max-w-2xl">
      <Link href="/admin/properties" className="inline-flex min-h-[44px] items-center text-sm underline">← Properties</Link>
      <h1 className="font-serif text-3xl">{isNew ? "Add property" : "Edit property"}</h1>
      {searchParams.error && <p role="alert" className="mt-3 rounded-xl bg-red-50 p-3 text-sm text-red-800">Please fill title, location, price and area.</p>}

      <form action={saveProperty} className="mt-4 space-y-4 rounded-2xl border border-emerald-900/10 bg-white p-4 sm:p-6">
        <input type="hidden" name="id" value={p?.id ?? ""} />

        <div>
          <label htmlFor="title" className="mb-1 block text-sm font-medium">Title *</label>
          <input id="title" name="title" required defaultValue={p?.title} className="field" placeholder="Premium Residential Plot, Raipur" />
        </div>
        <div>
          <label htmlFor="location" className="mb-1 block text-sm font-medium">Location *</label>
          <input id="location" name="location" required defaultValue={p?.location} className="field" placeholder="Raipur, Dehradun" />
        </div>
        <div className="grid grid-cols-2 gap-3">
          <div>
            <label htmlFor="price" className="mb-1 block text-sm font-medium">Asking price *</label>
            <input id="price" name="price" required defaultValue={p?.price} className="field" placeholder="₹ 68 Lakh" />
          </div>
          <div>
            <label htmlFor="area" className="mb-1 block text-sm font-medium">Plot area *</label>
            <input id="area" name="area" required defaultValue={p?.area} className="field" placeholder="200 sq yd" />
          </div>
        </div>
        <div>
          <label htmlFor="type" className="mb-1 block text-sm font-medium">Property type</label>
          <select id="type" name="type" defaultValue={p?.type ?? "Residential"} className="field">
            {types.map((t) => <option key={t}>{t}</option>)}
          </select>
        </div>

        <div className="space-y-1">
          <label className="flex min-h-[44px] items-center gap-3 text-sm font-medium">
            <input type="checkbox" name="verified" defaultChecked={p?.verified} className="h-5 w-5 accent-emerald-800" /> Verified (land records checked)
          </label>
          <label className="flex min-h-[44px] items-center gap-3 text-sm font-medium">
            <input type="checkbox" name="featured" defaultChecked={p?.featured} className="h-5 w-5 accent-emerald-800" /> Featured on homepage
          </label>
        </div>

        <div>
          <span className="mb-2 block text-sm font-medium">Photos (first one is the cover)</span>
          <ImageUploader initial={p?.images ?? []} />
        </div>

        <div>
          <label htmlFor="description" className="mb-1 block text-sm font-medium">Description</label>
          <textarea id="description" name="description" rows={5} defaultValue={p?.description} className="field py-3" />
        </div>
        <div>
          <label htmlFor="documents" className="mb-1 block text-sm font-medium">Available documents (one per line)</label>
          <textarea id="documents" name="documents" rows={4} defaultValue={p?.documents?.join("\n")} className="field py-3" placeholder={"Khatauni\nRegistry copy"} />
        </div>
        <div>
          <label htmlFor="mapQuery" className="mb-1 block text-sm font-medium">Map search text</label>
          <input id="mapQuery" name="mapQuery" defaultValue={p?.mapQuery} className="field" placeholder="Same as location if empty" />
        </div>

        <button className="btn btn-gold w-full">{isNew ? "Create property" : "Save changes"}</button>
      </form>
    </div>
  );
}
