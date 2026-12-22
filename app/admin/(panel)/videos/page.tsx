import { getVideos } from "@/lib/store";
import { deleteVideo, refreshThumbnail, saveVideo } from "@/lib/actions";
import { ConfirmButton, ImageUploader } from "@/components/AdminUi";

export default async function AdminVideos({ searchParams }: { searchParams: { error?: string } }) {
  const list = await getVideos();
  return (
    <div className="mx-auto max-w-2xl">
      <h1 className="font-serif text-3xl">Videos</h1>

      <form action={saveVideo} className="mt-4 space-y-3 rounded-2xl border border-emerald-900/10 bg-white p-4">
        <h2 className="font-serif text-xl">Add a video</h2>
        {searchParams.error && <p role="alert" className="text-sm text-red-700">Enter a title and a full https:// link.</p>}
        <div>
          <label htmlFor="v-title" className="mb-1 block text-sm font-medium">Title</label>
          <input id="v-title" name="title" required className="field" placeholder="Plot walkthrough, Raipur" />
        </div>
        <div>
          <label htmlFor="v-url" className="mb-1 block text-sm font-medium">YouTube or Instagram link</label>
          <input id="v-url" name="url" type="url" inputMode="url" required className="field" placeholder="https://www.youtube.com/shorts/…" />
        </div>
        <div>
          <span className="mb-1 block text-sm font-medium">Thumbnail (optional: fetched automatically from the link)</span>
          <ImageUploader />
        </div>
        <button className="btn btn-gold w-full">Add video</button>
      </form>

      <ul className="mt-5 space-y-2">
        {list.length === 0 && <li className="text-ink/60">No videos yet.</li>}
        {list.map((v) => (
          <li key={v.id} className="flex items-center gap-3 rounded-xl border border-emerald-900/10 bg-white p-3">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            {(v.thumbnail || v.ytId) && <img src={v.thumbnail || `https://i.ytimg.com/vi/${v.ytId}/hqdefault.jpg`} alt="" className="h-16 w-12 shrink-0 rounded-md object-cover" />}
            <div className="min-w-0 flex-1">
              <p className="truncate font-medium">{v.title}</p>
              <p className="truncate text-xs text-ink/60">{v.platform} · {v.url}</p>
            </div>
            {v.platform === "instagram" && (
              <form action={refreshThumbnail}>
                <input type="hidden" name="id" value={v.id} />
                <button className="min-h-[44px] px-2 text-xs font-medium text-emerald-900 underline">Refresh thumb</button>
              </form>
            )}
            <form action={deleteVideo}>
              <input type="hidden" name="id" value={v.id} />
              <ConfirmButton message="Remove this video?" className="min-h-[44px] px-3 text-sm font-medium text-red-700">Delete</ConfirmButton>
            </form>
          </li>
        ))}
      </ul>
    </div>
  );
}
