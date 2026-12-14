import { redirect } from "next/navigation";
import { loginAction } from "@/lib/actions";
import { getSession } from "@/lib/auth";
import { LogoMark } from "@/components/Logo";

export const metadata = { title: "Admin login", robots: { index: false, follow: false } };

export default async function Login({ searchParams }: { searchParams: { error?: string } }) {
  if (await getSession().catch(() => null)) redirect("/admin");
  return (
    <div className="flex min-h-screen items-center justify-center bg-emerald-950 px-4">
      <form action={loginAction} className="w-full max-w-sm space-y-4 rounded-2xl border border-gold-500/30 bg-ivory-50 p-6 shadow-luxe">
        <div className="flex flex-col items-center gap-2 text-center">
          <LogoMark size={52} />
          <h1 className="font-serif text-2xl text-emerald-900">SafeSquare Admin</h1>
        </div>
        <div>
          <label htmlFor="email" className="mb-1 block text-sm font-medium">Email</label>
          <input id="email" name="email" type="email" required autoComplete="username" className="field" />
        </div>
        <div>
          <label htmlFor="password" className="mb-1 block text-sm font-medium">Password</label>
          <input id="password" name="password" type="password" required autoComplete="current-password" className="field" />
        </div>
        {searchParams.error && <p role="alert" className="text-sm text-red-700">Incorrect email or password.</p>}
        <button className="btn btn-gold w-full">Sign in</button>
      </form>
    </div>
  );
}
