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
      const redirectTo = `${window.location.origin}/auth/callback?next=/admin/reset-password`;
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
    <div className="flex min-h-screen items-center justify-center bg-[#f6f2ea] px-5 py-12">
      <div className="w-full max-w-md rounded-sm border border-[#21231e]/12 bg-[#fcfaf6] p-8 shadow-[0_24px_60px_rgba(33,35,30,0.07)] md:p-10">
        <h1 className="font-display text-3xl text-[#21231e]">Reset Password</h1>
        <p className="mt-2 text-sm text-[#66655d]">
          Enter your administrator email address and we will send you a secure reset link.
        </p>

        {sent ? (
          <div className="mt-6 flex items-start gap-3 rounded-sm border border-[#3f443a]/25 bg-[#ece4d7]/60 p-4 text-sm text-[#21231e]">
            <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-[#3f443a]" />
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
                className="mb-1.5 block text-xs font-medium uppercase tracking-[0.14em] text-[#45473e]"
              >
                Email Address
              </label>
              <input
                id="reset-email"
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full rounded-sm border border-[#21231e]/18 bg-white px-3.5 py-2.5 text-sm text-[#21231e] focus:border-[#3f443a] focus:outline-none focus:ring-2 focus:ring-[#3f443a]/15"
              />
            </div>

            <button
              type="submit"
              disabled={loading}
              className="inline-flex w-full items-center justify-center gap-2 rounded-sm bg-[#3f443a] px-5 py-3 text-xs font-medium uppercase tracking-[0.16em] text-[#f6f2ea] transition hover:bg-[#262922] disabled:opacity-70"
            >
              {loading ? <Loader2 className="h-4 w-4 animate-spin" /> : null}
              Send Reset Link
            </button>
          </form>
        )}

        <div className="mt-7 border-t border-[#21231e]/10 pt-5 text-center">
          <Link
            href="/admin/login"
            className="inline-flex items-center gap-1.5 text-xs uppercase tracking-[0.14em] text-[#66655d] hover:text-[#21231e]"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            Back to Sign In
          </Link>
        </div>
      </div>
    </div>
  );
}
