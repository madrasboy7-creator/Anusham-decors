"use client";

import { ArrowLeft, CheckCircle2, Loader2 } from "lucide-react";
import Link from "next/link";
import { useState } from "react";
import { createClient } from "@/lib/supabase/client";

export default function ForgotPasswordPage() {
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);
  const [sent, setSent] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    setLoading(true);

    try {
      const supabase = createClient();
      const redirectTo = `${window.location.origin}/auth/callback?next=/reset-password`;
      const { error: resetErr } = await supabase.auth.resetPasswordForEmail(
        email.trim(),
        { redirectTo }
      );
      if (resetErr) {
        setError(resetErr.message);
      } else {
        setSent(true);
      }
    } catch {
      setError("Could not send password reset email. Please try again.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="flex min-h-screen items-center justify-center bg-[#f8f7f0] px-5 py-12">
      <div className="w-full max-w-md overflow-hidden rounded-sm border border-[#326009]/15 bg-white shadow-[0_24px_60px_rgba(31,40,23,0.08)]">
        <div className="flex flex-col items-center justify-center border-b-2 border-[#cf9b63] bg-[#336109] px-6 py-5">
          <img
            src="/images/brand/anusham-logo-official.png"
            alt="Anusham Decors"
            className="h-10 w-auto max-w-full object-contain"
          />
        </div>

        <div className="p-8 md:p-10">
          <h1 className="font-display text-3xl text-[#1f2817]">Reset Password</h1>
          <p className="mt-2 text-sm text-[#56614a]">
            Enter your administrator email address and we will send you a secure reset link.
          </p>

          {sent ? (
            <div className="mt-6 flex items-start gap-3 rounded-sm border border-[#326009]/25 bg-[#b3d38e]/25 p-4 text-sm text-[#1f2817]">
              <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-[#326009]" />
              <p>
                If an account exists for <strong>{email}</strong>, a password reset link has been sent. Check your inbox.
              </p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="mt-6 space-y-5">
              {error ? (
                <div
                  role="alert"
                  className="rounded-sm border border-[#9d3326]/30 bg-[#9d3326]/8 px-4 py-3 text-sm text-[#7f2318]"
                >
                  {error}
                </div>
              ) : null}

              <div>
                <label
                  htmlFor="reset-email"
                  className="mb-1.5 block text-xs font-semibold uppercase tracking-[0.14em] text-[#326009]"
                >
                  Email Address
                </label>
                <input
                  id="reset-email"
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full rounded-sm border border-[#326009]/22 bg-[#f8f7f0]/50 px-3.5 py-2.5 text-sm text-[#1f2817] focus:border-[#326009] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#9dc333]/35"
                />
              </div>

              <button
                type="submit"
                disabled={loading}
                className="inline-flex w-full items-center justify-center gap-2 rounded-sm bg-[#326009] px-5 py-3 text-xs font-semibold uppercase tracking-[0.16em] text-white transition hover:bg-[#4c6a24] disabled:opacity-70"
              >
                {loading ? <Loader2 className="h-4 w-4 animate-spin" /> : null}
                Send Reset Link
              </button>
            </form>
          )}

          <div className="mt-7 border-t border-[#326009]/12 pt-5 text-center">
            <Link
              href="/login"
              className="inline-flex items-center gap-1.5 text-xs uppercase tracking-[0.14em] text-[#56614a] hover:text-[#326009]"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              Back to Sign In
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
