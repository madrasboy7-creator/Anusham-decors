"use client";

import { ArrowLeft, Loader2, Lock } from "lucide-react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { Suspense, useState } from "react";
import { createClient } from "@/lib/supabase/client";

function LoginFormInner() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const rawNext = searchParams.get("next") || "/admin";
  const safeNext =
    rawNext.startsWith("/admin") && !rawNext.startsWith("//")
      ? rawNext
      : "/admin";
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
    <div className="flex min-h-screen items-center justify-center bg-[#f6f2ea] px-5 py-12">
      <div className="w-full max-w-md rounded-sm border border-[#21231e]/12 bg-[#fcfaf6] p-8 shadow-[0_24px_60px_rgba(33,35,30,0.07)] md:p-10">
        <div className="mb-8 flex items-center gap-3">
          <span
            aria-hidden="true"
            className="flex h-10 w-10 items-center justify-center rounded-sm bg-[#3f443a] font-display text-2xl text-[#f6f2ea]"
          >
            A
          </span>
          <div>
            <p className="font-display text-2xl leading-none text-[#21231e]">
              Anusham Decors
            </p>
            <p className="mt-1 text-[0.68rem] uppercase tracking-[0.18em] text-[#66655d]">
              Admin Portal
            </p>
          </div>
        </div>

        <h1 className="font-display text-3xl text-[#21231e]">
          Administrator Sign In
        </h1>
        <p className="mt-1.5 text-sm text-[#66655d]">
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
              className="mb-1.5 block text-xs font-medium uppercase tracking-[0.14em] text-[#45473e]"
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
              className="w-full rounded-sm border border-[#21231e]/18 bg-white px-3.5 py-2.5 text-sm text-[#21231e] focus:border-[#3f443a] focus:outline-none focus:ring-2 focus:ring-[#3f443a]/15"
            />
          </div>

          <div>
            <div className="mb-1.5 flex items-center justify-between">
              <label
                htmlFor="admin-password"
                className="text-xs font-medium uppercase tracking-[0.14em] text-[#45473e]"
              >
                Password
              </label>
              <Link
                href="/admin/forgot-password"
                className="text-xs text-[#66655d] underline underline-offset-4 hover:text-[#21231e]"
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
              className="w-full rounded-sm border border-[#21231e]/18 bg-white px-3.5 py-2.5 text-sm text-[#21231e] focus:border-[#3f443a] focus:outline-none focus:ring-2 focus:ring-[#3f443a]/15"
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className="inline-flex w-full items-center justify-center gap-2 rounded-sm bg-[#3f443a] px-5 py-3 text-xs font-medium uppercase tracking-[0.16em] text-[#f6f2ea] transition hover:bg-[#262922] disabled:opacity-70"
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

        <div className="mt-7 border-t border-[#21231e]/10 pt-5 text-center">
          <Link
            href="/"
            className="inline-flex items-center gap-1.5 text-xs uppercase tracking-[0.14em] text-[#66655d] transition hover:text-[#21231e]"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            Return to Website
          </Link>
        </div>
      </div>
    </div>
  );
}

export default function AdminLoginPage() {
  return (
    <Suspense
      fallback={
        <div className="flex min-h-screen items-center justify-center bg-[#f6f2ea] text-sm text-[#66655d]">
          Loading sign in...
        </div>
      }
    >
      <LoginFormInner />
    </Suspense>
  );
}
