"use client";
import { useState } from "react";
import { instagramEmbed } from "@/lib/video";

type V = { id: string; title: string; platform: "youtube" | "instagram"; url: string; ytId: string; thumbnail?: string };

export default function VideoCard({ v }: { v: V }) {
  const [play, setPlay] = useState(false);
  const yt = v.platform === "youtube" && !!v.ytId;
  const ig = v.platform === "instagram" ? instagramEmbed(v.url) : "";
  const canEmbed = yt || !!ig;
  const thumb = v.thumbnail || (yt ? `https://i.ytimg.com/vi/${v.ytId}/hqdefault.jpg` : "");
  const src = yt
    ? `https://www.youtube-nocookie.com/embed/${v.ytId}?autoplay=1&playsinline=1&rel=0`
    : ig;

  return (
    <div className="overflow-hidden rounded-2xl border border-emerald-900/10 bg-white shadow-luxe">
      <div className="relative aspect-[9/16] bg-emerald-900">
        {play && canEmbed ? (
          <iframe
            className="absolute inset-0 h-full w-full bg-white"
            src={src}
            title={v.title}
            allow="autoplay; encrypted-media; picture-in-picture"
            allowFullScreen
            loading="lazy"
          />
        ) : (
          <button
            type="button"
            className="group absolute inset-0 flex h-full w-full items-center justify-center bg-gradient-to-b from-emerald-800 to-emerald-950"
            onClick={() => (canEmbed ? setPlay(true) : window.open(v.url, "_blank", "noopener,noreferrer"))}
            aria-label={`Play: ${v.title}`}
          >
            {thumb && (
              // eslint-disable-next-line @next/next/no-img-element
              <img src={thumb} alt="" loading="lazy" decoding="async" className="absolute inset-0 h-full w-full object-cover" />
            )}
            <span className="absolute inset-0 bg-gradient-to-t from-emerald-950/70 via-transparent to-emerald-950/20" />
            <span className="relative flex h-16 w-16 items-center justify-center rounded-full bg-gold-400 text-2xl text-emerald-950 shadow-luxe transition group-active:scale-95">▶</span>
            <span className="absolute left-3 top-3 rounded-full bg-emerald-950/70 px-3 py-1 text-[11px] font-semibold uppercase tracking-wider text-gold-300">
              {v.platform}
            </span>
          </button>
        )}
      </div>
      <div className="p-3">
        <p className="text-sm font-medium leading-snug">{v.title}</p>
        <a href={v.url} target="_blank" rel="noopener noreferrer" className="mt-1 inline-flex min-h-[36px] items-center text-xs font-semibold text-emerald-900 underline">
          Open on {v.platform === "instagram" ? "Instagram" : "YouTube"}
        </a>
      </div>
    </div>
  );
}
