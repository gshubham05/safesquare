import { notFound } from "next/navigation";
import Link from "next/link";
import { adminPost } from "@/lib/store";
import { savePost } from "@/lib/actions";

export default async function PostForm({ params, searchParams }: { params: { id: string }; searchParams: { error?: string } }) {
  const isNew = params.id === "new";
  const p = isNew ? null : await adminPost(params.id);
  if (!isNew && !p) notFound();

  return (
    <div className="mx-auto max-w-2xl">
      <Link href="/admin/blog" className="inline-flex min-h-[44px] items-center text-sm underline">← Blog</Link>
      <h1 className="font-serif text-3xl">{isNew ? "Write article" : "Edit article"}</h1>
      {searchParams.error && <p role="alert" className="mt-3 rounded-xl bg-red-50 p-3 text-sm text-red-800">Title and content are required.</p>}

      <form action={savePost} className="mt-4 space-y-4 rounded-2xl border border-emerald-900/10 bg-white p-4 sm:p-6">
        <input type="hidden" name="id" value={p?.id ?? ""} />
        <div>
          <label htmlFor="title" className="mb-1 block text-sm font-medium">Title *</label>
          <input id="title" name="title" required defaultValue={p?.title} className="field" />
        </div>
        <div>
          <label htmlFor="category" className="mb-1 block text-sm font-medium">Category</label>
          <input id="category" name="category" defaultValue={p?.category ?? "Guides"} className="field" placeholder="Guides, Investment, News…" />
        </div>
        <div>
          <label htmlFor="excerpt" className="mb-1 block text-sm font-medium">Short summary</label>
          <textarea id="excerpt" name="excerpt" rows={2} defaultValue={p?.excerpt} className="field py-3" />
        </div>
        <div>
          <label htmlFor="content" className="mb-1 block text-sm font-medium">Content *</label>
          <textarea id="content" name="content" rows={14} required defaultValue={p?.content} className="field py-3 font-mono text-sm leading-6"
            placeholder={"## First heading\n\nYour paragraph here.\n\n## Second heading\n\nAnother paragraph."} />
          <p className="mt-1 text-xs text-ink/60">Start a line with “## ” for a heading (these build the table of contents). Leave a blank line between paragraphs.</p>
        </div>
        <label className="flex min-h-[44px] items-center gap-3 text-sm font-medium">
          <input type="checkbox" name="published" defaultChecked={p ? p.published : true} className="h-5 w-5 accent-emerald-800" /> Published
        </label>
        <button className="btn btn-gold w-full">{isNew ? "Publish article" : "Save changes"}</button>
      </form>
    </div>
  );
}
