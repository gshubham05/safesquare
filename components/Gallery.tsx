"use client";
import Image from "next/image";
import { useRef, useState } from "react";

export default function Gallery({ images, alt }: { images: string[]; alt: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const [i, setI] = useState(0);

  const go = (n: number) => {
    const el = ref.current;
    if (!el) return;
    const idx = (n + images.length) % images.length;
    el.scrollTo({ left: el.clientWidth * idx, behavior: "smooth" });
    setI(idx);
  };

  return (
    <div className="relative" role="region" aria-roledescription="carousel" aria-label="Property photos">
      <div
        ref={ref}
        onScroll={(e) => {
          const el = e.currentTarget;
          setI(Math.round(el.scrollLeft / el.clientWidth));
        }}
        className="flex snap-x snap-mandatory overflow-x-auto rounded-2xl [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
      >
        {images.map((src, n) => (
          <div key={src + n} className="relative aspect-[4/3] w-full shrink-0 snap-center">
            <Image src={src} alt={`${alt} — photo ${n + 1}`} fill sizes="(max-width:1024px) 100vw, 60vw" className="object-cover" priority={n === 0} />
          </div>
        ))}
      </div>
      <button type="button" onClick={() => go(i - 1)} aria-label="Previous photo" className="absolute left-2 top-1/2 hidden h-11 w-11 -translate-y-1/2 rounded-full bg-emerald-950/70 text-white sm:block">‹</button>
      <button type="button" onClick={() => go(i + 1)} aria-label="Next photo" className="absolute right-2 top-1/2 hidden h-11 w-11 -translate-y-1/2 rounded-full bg-emerald-950/70 text-white sm:block">›</button>
      <div className="absolute inset-x-0 bottom-3 flex justify-center gap-2" aria-hidden>
        {images.map((_, n) => (
          <span key={n} className={`h-2 rounded-full transition-all ${n === i ? "w-6 bg-gold-400" : "w-2 bg-white/70"}`} />
        ))}
      </div>
    </div>
  );
}
