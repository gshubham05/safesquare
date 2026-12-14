"use client";
import { useState } from "react";

type V = { id: string; title: string; platform: "youtube" | "instagram"; url: string; ytId: string };

export default function VideoCard({ v }: { v: V }) {
  const [play, setPlay] = useState(false);
  const yt = v.platform === "youtube" && v.ytId;

  return (
    <div className="overflow-hidden rounded-2xl border border-emerald-900/10 bg-white shadow-luxe">
      <div className="relative aspect-[9/16] bg-emerald-900">
        {play && yt ? (
          <iframe
            className="absolute inset-0 h-full w-full"
            src={`https://www.youtube-nocookie.com/embed/${v.ytId}?autoplay=1&playsinline=1&rel=0`}
            title={v.title}
            allow="autoplay; encrypted-media; picture-in-picture"
            allowFullScreen
            loading="lazy"
          />
        ) : (
          <button
            type="button"
            className="absolute inset-0 flex h-full w-full flex-col items-center justify-center bg-gradient-to-b from-emerald-800 to-emerald-950 text-ivory-50"
            onClick={() => (yt ? setPlay(true) : window.open(v.url, "_blank", "noopener,noreferrer"))}
            aria-label={`${yt ? "Play" : "Open on Instagram"}: ${v.title}`}
          >
            <span className="flex h-16 w-16 items-center justify-center rounded-full bg-gold-400 text-2xl text-emerald-950">▶</span>
            <span className="mt-3 text-xs font-semibold uppercase tracking-widest text-gold-300">
              {yt ? "Tap to play" : "Open on Instagram"}
            </span>
          </button>
        )}
      </div>
      <div className="p-3">
        <p className="text-[11px] font-semibold uppercase tracking-wider text-gold-600">{v.platform}</p>
        <p className="mt-0.5 text-sm font-medium leading-snug">{v.title}</p>
      </div>
    </div>
  );
}
