import Link from "next/link";
import { adminPosts } from "@/lib/store";
import { deletePost } from "@/lib/actions";
import { ConfirmButton } from "@/components/AdminUi";

export default async function AdminBlog() {
  const list = await adminPosts();
  return (
    <div>
      <div className="flex items-center justify-between gap-3">
        <h1 className="font-serif text-3xl">Blog</h1>
        <Link href="/admin/blog/new" className="btn btn-gold !min-h-[44px]">+ Write</Link>
      </div>
      {list.length === 0 ? (
        <p className="mt-6 text-ink/60">No articles yet.</p>
      ) : (
        <ul className="mt-4 space-y-3">
          {list.map((p) => (
            <li key={p.id} className="rounded-2xl border border-emerald-900/10 bg-white p-4">
              <p className="text-xs font-semibold uppercase tracking-wider text-gold-600">
                {p.category} · {p.published ? "Published" : "Draft"}
              </p>
              <p className="mt-1 font-serif text-xl leading-snug">{p.title}</p>
              <div className="mt-2 flex items-center gap-2">
                {p.published && <Link href={`/blog/${p.slug}`} target="_blank" className="flex min-h-[44px] items-center text-sm underline">View</Link>}
                <Link href={`/admin/blog/${p.id}`} className="flex min-h-[44px] items-center px-3 text-sm font-medium text-emerald-900 underline">Edit</Link>
                <form action={deletePost} className="ml-auto">
                  <input type="hidden" name="id" value={p.id} />
                  <ConfirmButton message="Delete this article?" className="min-h-[44px] px-3 text-sm font-medium text-red-700">Delete</ConfirmButton>
                </form>
              </div>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
