"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";

const tabs = [
  { href: "/admin", label: "Home", icon: "◈" },
  { href: "/admin/properties", label: "Plots", icon: "▦" },
  { href: "/admin/leads", label: "Leads", icon: "☎" },
  { href: "/admin/blog", label: "Blog", icon: "✎" },
  { href: "/admin/videos", label: "Videos", icon: "▶" },
];

export function AdminTabs() {
  const path = usePathname();
  const active = (h: string) => (h === "/admin" ? path === "/admin" : path.startsWith(h));
  return (
    <nav aria-label="Admin" className="fixed inset-x-0 bottom-0 z-30 border-t border-gold-500/30 bg-emerald-950 md:static md:border-0 md:bg-transparent"
      style={{ paddingBottom: "env(safe-area-inset-bottom)" }}>
      <ul className="mx-auto flex max-w-5xl justify-around md:justify-start md:gap-2">
        {tabs.map((t) => (
          <li key={t.href} className="flex-1 md:flex-none">
            <Link href={t.href} aria-current={active(t.href) ? "page" : undefined}
              className={`flex min-h-[56px] flex-col items-center justify-center gap-0.5 text-[11px] font-medium md:min-h-[44px] md:flex-row md:gap-2 md:rounded-full md:px-5 md:text-sm ${
                active(t.href) ? "text-gold-300 md:bg-emerald-900 md:text-ivory-50" : "text-ivory-100/70 md:text-emerald-900 md:hover:bg-emerald-900/10"
              }`}>
              <span aria-hidden className="text-lg leading-none md:text-base">{t.icon}</span>
              {t.label}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}

/** Submit button that asks for confirmation first (for delete). */
export function ConfirmButton({ children, message = "Are you sure?", className = "" }: { children: React.ReactNode; message?: string; className?: string }) {
  return (
    <button type="submit" className={className} onClick={(e) => { if (!confirm(message)) e.preventDefault(); }}>
      {children}
    </button>
  );
}

const MAX = 1600;

async function compress(file: File): Promise<File> {
  if (!file.type.startsWith("image/") || file.type === "image/svg+xml" || file.type === "image/gif") return file;
  try {
    const bmp = await createImageBitmap(file);
    const scale = Math.min(1, MAX / Math.max(bmp.width, bmp.height));
    const c = document.createElement("canvas");
    c.width = Math.round(bmp.width * scale);
    c.height = Math.round(bmp.height * scale);
    c.getContext("2d")!.drawImage(bmp, 0, 0, c.width, c.height);
    const blob: Blob | null = await new Promise((r) => c.toBlob(r, "image/jpeg", 0.82));
    return blob ? new File([blob], file.name.replace(/\.\w+$/, "") + ".jpg", { type: "image/jpeg" }) : file;
  } catch {
    return file;
  }
}

export function ImageUploader({ initial = [] }: { initial?: string[] }) {
  const [images, setImages] = useState<string[]>(initial);
  const [busy, setBusy] = useState(false);
  const [err, setErr] = useState("");
  const [url, setUrl] = useState("");

  async function onFiles(files: FileList | null) {
    if (!files?.length) return;
    setBusy(true);
    setErr("");
    for (const f of Array.from(files).slice(0, 8)) {
      try {
        const fd = new FormData();
        fd.append("file", await compress(f));
        const res = await fetch("/api/admin/upload", { method: "POST", body: fd });
        const j = await res.json();
        if (!res.ok) throw new Error(j.error || "Upload failed");
        setImages((a) => [...a, j.url]);
      } catch (e) {
        setErr((e as Error).message);
        break;
      }
    }
    setBusy(false);
  }

  return (
    <div>
      <input type="hidden" name="images" value={images.join("\n")} />
      {images.length > 0 && (
        <ul className="mb-3 grid grid-cols-3 gap-2 sm:grid-cols-4">
          {images.map((src, i) => (
            <li key={src + i} className="relative aspect-square overflow-hidden rounded-xl border border-emerald-900/15 bg-emerald-900/5">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={src} alt={`Photo ${i + 1}`} className="h-full w-full object-cover" />
              {i === 0 && <span className="absolute left-1 top-1 rounded bg-gold-400 px-1.5 text-[10px] font-semibold text-emerald-950">Cover</span>}
              <button type="button" aria-label={`Remove photo ${i + 1}`} onClick={() => setImages((a) => a.filter((_, n) => n !== i))}
                className="absolute right-1 top-1 flex h-8 w-8 items-center justify-center rounded-full bg-emerald-950/80 text-white">×</button>
            </li>
          ))}
        </ul>
      )}
      <label className="btn btn-dark w-full cursor-pointer sm:w-auto">
        {busy ? "Uploading…" : "+ Upload photos"}
        <input type="file" accept="image/*" multiple className="sr-only" disabled={busy} onChange={(e) => { onFiles(e.target.files); e.target.value = ""; }} />
      </label>
      <div className="mt-3 flex gap-2">
        <input value={url} onChange={(e) => setUrl(e.target.value)} className="field" placeholder="…or paste an image URL" aria-label="Image URL" inputMode="url" />
        <button type="button" className="btn btn-outline-dark shrink-0" onClick={() => { if (/^https?:\/\//i.test(url.trim())) { setImages((a) => [...a, url.trim()]); setUrl(""); } }}>Add</button>
      </div>
      {err && <p role="alert" className="mt-2 text-sm text-red-700">{err}</p>}
    </div>
  );
}
