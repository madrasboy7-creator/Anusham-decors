"use client";

import { CheckCircle2, Loader2 } from "lucide-react";
import Link from "next/link";
import { useState } from "react";
import { createClient } from "@/lib/supabase/client";

export default function ResetPasswordPage() {
  const [password, setPassword] = useState("");
  const [confirm, setConfirm] = useState("");
  const [loading, setLoading] = useState(false);
  const [done, setDone] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    if (password.length < 10) {
      setError("Password must be at least 10 characters.");
      return;
    }
    if (password !== confirm) {
      setError("Passwords do not match.");
      return;
    }

    setLoading(true);
    try {
      const supabase = createClient();
      const { error: updateErr } = await supabase.auth.updateUser({ password });
      if (updateErr) {
        setError(updateErr.message);
      } else {
        setDone(true);
      }
    } catch {
      setError("Failed to update password. Request a new reset link.");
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
          <h1 className="font-display text-3xl text-[#1f2817]">
            Set New Password
          </h1>
          <p className="mt-2 text-sm text-[#56614a]">
            Choose a strong password of at least 10 characters.
          </p>

          {done ? (
            <div className="mt-6 space-y-4">
              <div className="flex items-start gap-3 rounded-sm border border-[#326009]/25 bg-[#b3d38e]/25 p-4 text-sm text-[#1f2817]">
                <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-[#326009]" />
                <p>Your password has been updated successfully.</p>
              </div>
              <Link
                href="/"
                className="inline-flex w-full items-center justify-center rounded-sm bg-[#326009] px-5 py-3 text-xs font-semibold uppercase tracking-[0.16em] text-white transition hover:bg-[#4c6a24]"
              >
                Continue to Dashboard
              </Link>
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
                  htmlFor="new-password"
                  className="mb-1.5 block text-xs font-semibold uppercase tracking-[0.14em] text-[#326009]"
                >
                  New Password
                </label>
                <input
                  id="new-password"
                  type="password"
                  required
                  minLength={10}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full rounded-sm border border-[#326009]/22 bg-[#f8f7f0]/50 px-3.5 py-2.5 text-sm text-[#1f2817] focus:border-[#326009] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#9dc333]/35"
                />
              </div>

              <div>
                <label
                  htmlFor="confirm-password"
                  className="mb-1.5 block text-xs font-semibold uppercase tracking-[0.14em] text-[#326009]"
                >
                  Confirm Password
                </label>
                <input
                  id="confirm-password"
                  type="password"
                  required
                  minLength={10}
                  value={confirm}
                  onChange={(e) => setConfirm(e.target.value)}
                  className="w-full rounded-sm border border-[#326009]/22 bg-[#f8f7f0]/50 px-3.5 py-2.5 text-sm text-[#1f2817] focus:border-[#326009] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#9dc333]/35"
                />
              </div>

              <button
                type="submit"
                disabled={loading}
                className="inline-flex w-full items-center justify-center gap-2 rounded-sm bg-[#326009] px-5 py-3 text-xs font-semibold uppercase tracking-[0.16em] text-white transition hover:bg-[#4c6a24] disabled:opacity-70"
              >
                {loading ? <Loader2 className="h-4 w-4 animate-spin" /> : null}
                Update Password
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
