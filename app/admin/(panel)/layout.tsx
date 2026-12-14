import Link from "next/link";
import Logo from "@/components/Logo";
import { AdminTabs } from "@/components/AdminUi";
import { logoutAction } from "@/lib/actions";
import { requireAdmin } from "@/lib/auth";

export const metadata = { title: "Admin", robots: { index: false, follow: false } };
export const dynamic = "force-dynamic";

export default async function PanelLayout({ children }: { children: React.ReactNode }) {
  await requireAdmin();
  return (
    <div className="min-h-screen bg-ivory-100 pb-24 md:pb-10">
      <header className="sticky top-0 z-20 border-b border-gold-500/20 bg-emerald-950">
        <div className="container-x flex h-14 items-center justify-between">
          <Link href="/admin" aria-label="Admin home"><Logo /></Link>
          <div className="flex items-center gap-2">
            <Link href="/" target="_blank" className="hidden min-h-[40px] items-center px-3 text-sm text-ivory-100/80 sm:flex">View site ↗</Link>
            <form action={logoutAction}>
              <button className="min-h-[40px] rounded-full border border-gold-500/50 px-4 text-sm text-gold-300">Log out</button>
            </form>
          </div>
        </div>
      </header>
      <div className="container-x pt-4 md:pt-6">
        <AdminTabs />
        <div className="mt-4">{children}</div>
      </div>
    </div>
  );
}
