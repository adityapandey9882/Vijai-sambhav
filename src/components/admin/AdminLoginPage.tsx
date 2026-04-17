"use client";

import { FormEvent, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { LockKeyhole, ShieldCheck } from "lucide-react";

type AdminLoginPageProps = {
  redirectTo?: string;
};

export default function AdminLoginPage({ redirectTo }: AdminLoginPageProps) {
  const router = useRouter();
  const [identifier, setIdentifier] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setIsSubmitting(true);
    setError(null);

    try {
      const response = await fetch("/api/admin/login", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          identifier,
          password,
          redirectTo,
        }),
      });

      const payload = (await response.json()) as {
        ok?: boolean;
        error?: string;
        redirectTo?: string;
      };

      if (!response.ok || !payload.ok) {
        setError(payload.error || "Login failed.");
        return;
      }

      router.replace(payload.redirectTo || "/admin");
      router.refresh();
    } catch {
      setError("Login failed. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <div className="min-h-screen bg-slate-950 px-4 py-8 sm:px-6 lg:px-8">
      <div className="mx-auto flex min-h-[calc(100vh-4rem)] w-full max-w-5xl items-center justify-center">
        <div className="grid w-full overflow-hidden rounded-xl border border-white/10 bg-white shadow-2xl lg:grid-cols-[minmax(0,1fr)_minmax(340px,0.82fr)]">
          <div className="relative hidden min-h-[580px] overflow-hidden bg-slate-900 lg:block">
            <Image
              src="/about.jpg"
              alt="Vijai Sambhav Foundation"
              fill
              sizes="50vw"
              className="object-cover opacity-25"
            />
            <div className="absolute inset-0 bg-gradient-to-br from-slate-950 via-slate-900/85 to-primary/85" />
            <div className="relative z-10 flex h-full flex-col justify-between p-8 text-white">
              <Link href="/" className="inline-flex items-center gap-3 self-start">
                <div className="relative h-12 w-12 overflow-hidden rounded-xl bg-white/10 p-2">
                  <Image
                    src="/logo.png"
                    alt="Vijai Sambhav logo"
                    fill
                    sizes="48px"
                    className="object-contain"
                  />
                </div>
                <div>
                  <p className="text-lg font-black tracking-tight">Vijai Sambhav</p>
                  <p className="text-sm text-white/70">Foundation Admin</p>
                </div>
              </Link>

              <div className="max-w-xl">
                <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-4 py-2 text-xs font-bold uppercase tracking-[0.22em] text-white/85">
                  <ShieldCheck className="h-4 w-4" />
                  Secure Access
                </span>
                <h1 className="mt-5 text-3xl font-black leading-tight tracking-tight">
                  Sign in to manage the live admin workspace.
                </h1>
                <p className="mt-3 text-sm leading-relaxed text-white/75">
                  Access homepage content, events, gallery, media coverage, team
                  profiles, and site settings from one dashboard.
                </p>
              </div>

              <Link
                href="/"
                className="text-sm font-semibold text-white/80 transition hover:text-white"
              >
                Back to public website
              </Link>
            </div>
          </div>

          <div className="flex items-center bg-white px-5 py-7 sm:px-7 lg:px-8">
            <div className="mx-auto w-full max-w-sm">
              <div className="mb-7 lg:hidden">
                <Link href="/" className="inline-flex items-center gap-3">
                  <div className="relative h-11 w-11 overflow-hidden rounded-xl bg-primary/10 p-2">
                    <Image
                      src="/logo.png"
                      alt="Vijai Sambhav logo"
                      fill
                      sizes="44px"
                      className="object-contain"
                    />
                  </div>
                  <div>
                    <p className="text-lg font-black tracking-tight text-slate-900">
                      Vijai Sambhav
                    </p>
                    <p className="text-sm text-slate-500">Foundation Admin</p>
                  </div>
                </Link>
              </div>

              <div>
                <span className="inline-flex items-center gap-2 rounded-full bg-primary/10 px-4 py-2 text-xs font-bold uppercase tracking-[0.22em] text-primary">
                  <LockKeyhole className="h-4 w-4" />
                  Admin Login
                </span>
                <h2 className="mt-4 text-[2rem] font-black tracking-tight text-slate-900">
                  Welcome back
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-slate-500">
                  Enter admin credentials to continue to the control panel.
                </p>
              </div>

              <form onSubmit={handleSubmit} className="mt-7 space-y-4">
                <div className="space-y-2">
                  <label className="text-xs font-black uppercase tracking-[0.18em] text-slate-500">
                    Username or Email
                  </label>
                  <input
                    type="text"
                    value={identifier}
                    onChange={(event) => setIdentifier(event.target.value)}
                    className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3.5 text-sm font-semibold text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-primary focus:bg-white focus:ring-4 focus:ring-primary/10"
                    placeholder="admin or admin@vijaisambhav.org"
                    autoComplete="username"
                    required
                  />
                </div>

                <div className="space-y-2">
                  <label className="text-xs font-black uppercase tracking-[0.18em] text-slate-500">
                    Password
                  </label>
                  <input
                    type="password"
                    value={password}
                    onChange={(event) => setPassword(event.target.value)}
                    className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3.5 text-sm font-semibold text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-primary focus:bg-white focus:ring-4 focus:ring-primary/10"
                    placeholder="Enter password"
                    autoComplete="current-password"
                    required
                  />
                </div>

                {error ? (
                  <p className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm font-medium text-red-600">
                    {error}
                  </p>
                ) : null}

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="inline-flex w-full items-center justify-center rounded-xl bg-primary px-6 py-4 text-sm font-black uppercase tracking-[0.18em] text-white shadow-lg shadow-primary/20 transition hover:bg-primary-dark disabled:cursor-not-allowed disabled:opacity-60"
                >
                  {isSubmitting ? "Signing In..." : "Sign In"}
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
