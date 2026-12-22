import { connect, dbEnabled } from "@/lib/db";
import { VideoModel } from "@/lib/models";

export const runtime = "nodejs";

export async function GET(_: Request, { params }: { params: { id: string } }) {
  if (!dbEnabled || !/^[a-f0-9]{24}$/i.test(params.id)) return new Response("Not found", { status: 404 });
  try {
    await connect();
    const d = await VideoModel.findById(params.id).select("thumbData thumbType");
    if (!d?.thumbData) return new Response("Not found", { status: 404 });
    return new Response(new Uint8Array(d.thumbData as Buffer), {
      headers: { "content-type": d.thumbType || "image/jpeg", "cache-control": "public, max-age=86400, stale-while-revalidate=604800" },
    });
  } catch {
    return new Response("Error", { status: 500 });
  }
}
