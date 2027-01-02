"use client";

import { ExternalLink, Loader2, Lock } from "lucide-react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { Suspense, useState } from "react";
import { createClient } from "@/lib/supabase/client";

const PUBLIC_SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/+$/, "") ||
  "https://anushamdecors.vercel.app";

function LoginFormInner() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const rawNext = searchParams.get("next") || "/";
  const safeNext =
    rawNext.startsWith("/") &&
    !rawNext.startsWith("//") &&
    !rawNext.startsWith("/login")
      ? rawNext
      : "/";
  const urlError = searchParams.get("error");

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(
    urlError === "unauthorized"
      ? "Administrator access is required to view that page."
      : urlError === "auth_callback_failed"
        ? "The authentication link is invalid or has expired. Please try again."
        : null
  );

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    setLoading(true);

    try {
      const supabase = createClient();
      const { data, error: signInError } = await supabase.auth.signInWithPassword({
        email: email.trim(),
        password,
      });

      if (signInError || !data.user) {
        setError(signInError?.message || "Invalid email or password.");
        setLoading(false);
        return;
      }

      // Verify profile has active admin privileges before navigating
      const { data: profile, error: profileErr } = await supabase
        .from("profiles")
        .select("role, is_active")
        .eq("id", data.user.id)
        .maybeSingle();

      if (profileErr || !profile || profile.role !== "admin" || !profile.is_active) {
        await supabase.auth.signOut({ scope: "local" });
        setError(
          "This account is not authorized as an active administrator. Contact the site owner."
        );
        setLoading(false);
        return;
      }

      router.replace(safeNext);
      router.refresh();
    } catch {
      setError("Unable to sign in right now. Please try again.");
      setLoading(false);
    }
  }

  return (
    <div className="p-8 md:p-10">
      <h1 className="font-display text-3xl text-[#1f2817]">
        Administrator Sign In
      </h1>
      <p className="mt-1.5 text-sm text-[#56614a]">
        Sign in with your authorized administrator email and password.
      </p>

      {error ? (
        <div
          role="alert"
          className="mt-5 rounded-sm border border-[#9d3326]/30 bg-[#9d3326]/8 px-4 py-3 text-sm text-[#7f2318]"
        >
          {error}
        </div>
      ) : null}

      <form onSubmit={handleSubmit} className="mt-6 space-y-5">
        <div>
          <label
            htmlFor="admin-email"
            className="mb-1.5 block text-xs font-semibold uppercase tracking-[0.14em] text-[#326009]"
          >
            Email Address
          </label>
          <input
            id="admin-email"
            type="email"
            required
            autoComplete="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="name@domain.com"
            className="w-full rounded-sm border border-[#326009]/22 bg-[#f8f7f0]/50 px-3.5 py-2.5 text-sm text-[#1f2817] focus:border-[#326009] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#9dc333]/35"
          />
        </div>

        <div>
          <div className="mb-1.5 flex items-center justify-between">
            <label
              htmlFor="admin-password"
              className="text-xs font-semibold uppercase tracking-[0.14em] text-[#326009]"
            >
              Password
            </label>
            <Link
              href="/forgot-password"
              className="text-xs text-[#4c6a24] underline underline-offset-4 hover:text-[#326009]"
            >
              Forgot password?
            </Link>
          </div>
          <input
            id="admin-password"
            type="password"
            required
            autoComplete="current-password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="w-full rounded-sm border border-[#326009]/22 bg-[#f8f7f0]/50 px-3.5 py-2.5 text-sm text-[#1f2817] focus:border-[#326009] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#9dc333]/35"
          />
        </div>

        <button
          type="submit"
          disabled={loading}
          className="inline-flex w-full items-center justify-center gap-2 rounded-sm bg-[#326009] px-5 py-3 text-xs font-semibold uppercase tracking-[0.16em] text-white transition hover:bg-[#4c6a24] disabled:opacity-70"
        >
          {loading ? (
            <>
              <Loader2 className="h-4 w-4 animate-spin" />
              Signing In...
            </>
          ) : (
            <>
              <Lock className="h-3.5 w-3.5" />
              Sign In
            </>
          )}
        </button>
      </form>

      <div className="mt-7 border-t border-[#326009]/12 pt-5 text-center">
        <a
          href={PUBLIC_SITE_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 text-xs uppercase tracking-[0.14em] text-[#56614a] transition hover:text-[#326009]"
        >
          Open Public Website
          <ExternalLink className="h-3.5 w-3.5" />
        </a>
      </div>
    </div>
  );
}

export default function AdminLoginPage() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-[#f8f7f0] px-5 py-12">
      <div className="w-full max-w-md overflow-hidden rounded-sm border border-[#326009]/15 bg-white shadow-[0_24px_60px_rgba(31,40,23,0.08)]">
        {/* Official Logo Header Band rendered immediately in SSR HTML */}
        <div className="flex flex-col items-center justify-center border-b-2 border-[#cf9b63] bg-[#336109] px-6 py-6 text-center">
          <img
            src="/images/brand/anusham-logo-official.png"
            alt="Anusham Decors — Commitment in Quality Service"
            className="h-12 w-auto max-w-full object-contain"
          />
          <p className="mt-2.5 text-[0.65rem] font-semibold uppercase tracking-[0.24em] text-[#b3d38e]">
            Authorized Admin Portal
          </p>
        </div>

        <Suspense
          fallback={
            <div className="p-10 text-center text-sm text-[#56614a]">
              Loading sign in...
            </div>
          }
        >
          <LoginFormInner />
        </Suspense>
      </div>
    </div>
  );
}
