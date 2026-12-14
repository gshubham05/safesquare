import VideoCard from "@/components/VideoCard";
import StickyBar from "@/components/StickyBar";
import { getVideos } from "@/lib/store";
import { site } from "@/lib/config";

export const metadata = { title: "Videos" };

export const revalidate = 60;

export default async function Videos() {
  const videos = await getVideos();
  return (
    <div className="container-x py-10 pb-32 lg:pb-12">
      <p className="eyebrow">Watch</p>
      <h1 className="h-section mt-1">Land Tours &amp; Tips</h1>
      <div className="mt-4 flex flex-col gap-3 sm:flex-row">
        <a href={site.instagram} target="_blank" rel="noopener noreferrer" className="btn btn-dark">Open Instagram</a>
        <a href={site.youtube} target="_blank" rel="noopener noreferrer" className="btn btn-outline-dark">Open YouTube</a>
      </div>
      <div className="mx-auto mt-8 grid max-w-sm grid-cols-1 gap-5 min-[480px]:max-w-none min-[480px]:grid-cols-2 lg:grid-cols-4">
        {videos.map((v) => <VideoCard key={v.id} v={v} />)}
      </div>
      <StickyBar />
    </div>
  );
}
