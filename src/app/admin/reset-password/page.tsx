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
    <div className="flex min-h-screen items-center justify-center bg-[#f6f2ea] px-5 py-12">
      <div className="w-full max-w-md rounded-sm border border-[#21231e]/12 bg-[#fcfaf6] p-8 shadow-[0_24px_60px_rgba(33,35,30,0.07)] md:p-10">
        <h1 className="font-display text-3xl text-[#21231e]">
          Set New Password
        </h1>
        <p className="mt-2 text-sm text-[#66655d]">
          Choose a strong password of at least 10 characters.
        </p>

        {done ? (
          <div className="mt-6 space-y-4">
            <div className="flex items-start gap-3 rounded-sm border border-[#3f443a]/25 bg-[#ece4d7]/60 p-4 text-sm text-[#21231e]">
              <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-[#3f443a]" />
              <p>Your password has been updated successfully.</p>
            </div>
            <Link
              href="/admin"
              className="inline-flex w-full items-center justify-center rounded-sm bg-[#3f443a] px-5 py-3 text-xs font-medium uppercase tracking-[0.16em] text-[#f6f2ea]"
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
                className="mb-1.5 block text-xs font-medium uppercase tracking-[0.14em] text-[#45473e]"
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
                className="w-full rounded-sm border border-[#21231e]/18 bg-white px-3.5 py-2.5 text-sm text-[#21231e] focus:border-[#3f443a] focus:outline-none focus:ring-2 focus:ring-[#3f443a]/15"
              />
            </div>

            <div>
              <label
                htmlFor="confirm-password"
                className="mb-1.5 block text-xs font-medium uppercase tracking-[0.14em] text-[#45473e]"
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
                className="w-full rounded-sm border border-[#21231e]/18 bg-white px-3.5 py-2.5 text-sm text-[#21231e] focus:border-[#3f443a] focus:outline-none focus:ring-2 focus:ring-[#3f443a]/15"
              />
            </div>

            <button
              type="submit"
              disabled={loading}
              className="inline-flex w-full items-center justify-center gap-2 rounded-sm bg-[#3f443a] px-5 py-3 text-xs font-medium uppercase tracking-[0.16em] text-[#f6f2ea] transition hover:bg-[#262922] disabled:opacity-70"
            >
              {loading ? <Loader2 className="h-4 w-4 animate-spin" /> : null}
              Update Password
            </button>
          </form>
        )}
      </div>
    </div>
  );
}
