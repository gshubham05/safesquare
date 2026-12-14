"use client";
import { useEffect, useRef } from "react";

export default function HeroMotion({ children }: { children: React.ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let ctx: { revert: () => void } | undefined;
    import("gsap").then(({ gsap }) => {
      if (!ref.current) return;
      ctx = gsap.context(() => {
        gsap.from("[data-h]", { y: 22, opacity: 0, duration: 0.7, stagger: 0.12, ease: "power2.out" });
      }, ref);
    });
    return () => ctx?.revert();
  }, []);

  return <div ref={ref}>{children}</div>;
}
