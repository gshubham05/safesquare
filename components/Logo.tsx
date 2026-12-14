export function LogoMark({ size = 40 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 64 64" role="img" aria-label="SafeSquare emblem">
      <defs>
        <linearGradient id="ssg" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#E8D29A" />
          <stop offset="1" stopColor="#A9832F" />
        </linearGradient>
      </defs>
      <rect width="64" height="64" rx="15" fill="#0A2E28" />
      <rect x="13" y="13" width="38" height="38" rx="4" fill="none" stroke="url(#ssg)" strokeWidth="3.5" />
      <path d="M22 33.5l7.5 7.5L43 25" fill="none" stroke="url(#ssg)" strokeWidth="4.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export default function Logo({ light = true }: { light?: boolean }) {
  return (
    <span className="flex items-center gap-2.5">
      <LogoMark />
      <span className="leading-none">
        <span className={`block font-serif text-xl tracking-wide ${light ? "text-ivory-50" : "text-emerald-900"}`}>
          Safe<span className="text-gold-400">Square</span>
        </span>
        <span className={`mt-1 block text-[9px] font-semibold uppercase tracking-[0.28em] ${light ? "text-gold-300/80" : "text-gold-600"}`}>
          Verified Land
        </span>
      </span>
    </span>
  );
}
