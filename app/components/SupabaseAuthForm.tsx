"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { createSupabaseBrowserClient } from "@/lib/supabase/client";
import { useCollectorAuth } from "@/lib/supabase/useAuth";

export type AuthTab = "login" | "join" | "magic" | "reset";

interface SupabaseAuthFormProps {
  initialMode?: "login" | "join";
  onSuccess?: () => void;
}

export default function SupabaseAuthForm({
  initialMode = "login",
  onSuccess,
}: SupabaseAuthFormProps) {
  const router = useRouter();
  const { isConfigured, signInDemo } = useCollectorAuth();

  const [tab, setTab] = useState<AuthTab>(initialMode);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [handle, setHandle] = useState("");
  const [interest, setInterest] = useState("");
  const [busy, setBusy] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [infoMsg, setInfoMsg] = useState<string | null>(null);

  const completeAndRedirect = () => {
    onSuccess?.();
    router.push("/home");
  };

  const handleOAuth = async (provider: "google" | "github") => {
    setErrorMsg(null);
    setInfoMsg(null);

    const supabase = createSupabaseBrowserClient();
    if (!supabase) {
      // Demo fallback when Supabase env vars are not configured yet
      signInDemo(`collector@${provider}.demo`, `${provider}_collector`);
      completeAndRedirect();
      return;
    }

    setBusy(true);
    const { error } = await supabase.auth.signInWithOAuth({
      provider,
      options: {
        redirectTo: `${window.location.origin}/auth/callback?next=/home`,
      },
    });
    setBusy(false);

    if (error) {
      setErrorMsg(error.message);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);
    setInfoMsg(null);

    const supabase = createSupabaseBrowserClient();
    if (!supabase) {
      if (tab === "reset") {
        setInfoMsg(
          "Preview mode: connect Supabase env keys to send real password reset emails."
        );
        return;
      }
      signInDemo(email, handle, interest);
      completeAndRedirect();
      return;
    }

    setBusy(true);

    if (tab === "login") {
      const { error } = await supabase.auth.signInWithPassword({
        email,
        password,
      });
      setBusy(false);
      if (error) {
        setErrorMsg(error.message);
        return;
      }
      completeAndRedirect();
      return;
    }

    if (tab === "join") {
      const { data, error } = await supabase.auth.signUp({
        email,
        password,
        options: {
          emailRedirectTo: `${window.location.origin}/auth/callback?next=/home`,
          data: {
            collector_handle:
              handle.trim().replace(/^@/, "") || email.split("@")[0],
            primary_interest: interest.trim() || undefined,
          },
        },
      });
      setBusy(false);
      if (error) {
        setErrorMsg(error.message);
        return;
      }
      if (data.session) {
        completeAndRedirect();
      } else {
        setInfoMsg(
          "Account created. Check your inbox to confirm your email before signing in."
        );
      }
      return;
    }

    if (tab === "magic") {
      const { error } = await supabase.auth.signInWithOtp({
        email,
        options: {
          emailRedirectTo: `${window.location.origin}/auth/callback?next=/home`,
        },
      });
      setBusy(false);
      if (error) {
        setErrorMsg(error.message);
        return;
      }
      setInfoMsg("Magic link sent. Open the link in your email to continue.");
      return;
    }

    if (tab === "reset") {
      const { error } = await supabase.auth.resetPasswordForEmail(email, {
        redirectTo: `${window.location.origin}/auth/callback?next=/home`,
      });
      setBusy(false);
      if (error) {
        setErrorMsg(error.message);
        return;
      }
      setInfoMsg("Password reset instructions sent to your email.");
    }
  };

  return (
    <div className="space-y-5">
      {/* Free Plan Provider Tabs */}
      <div className="grid grid-cols-3 border border-white/15 bg-[#080808] text-xs">
        {(
          [
            { id: "login", label: "Sign In" },
            { id: "join", label: "Create Account" },
            { id: "magic", label: "Magic Link" },
          ] as const
        ).map((item) => {
          const active = tab === item.id;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => {
                setTab(item.id);
                setErrorMsg(null);
                setInfoMsg(null);
              }}
              className={`py-2.5 text-center font-medium transition-colors cursor-pointer ${
                active
                  ? "bg-[#D4AF37] text-[#000000]"
                  : "text-[#9A9A9A] hover:text-[#FFFFFF]"
              }`}
            >
              {item.label}
            </button>
          );
        })}
      </div>

      {/* OAuth Providers (Supabase Free Plan) */}
      {tab !== "reset" && (
        <div className="space-y-2.5">
          <button
            type="button"
            disabled={busy}
            onClick={() => handleOAuth("google")}
            className="w-full py-2.5 px-4 border border-white/20 bg-[#080808] hover:border-[#D4AF37] text-sm text-[#FFFFFF] flex items-center justify-center gap-3 transition-colors cursor-pointer disabled:opacity-50"
          >
            <svg width="16" height="16" viewBox="0 0 24 24" aria-hidden="true">
              <path
                fill="currentColor"
                d="M21.35 11.1h-9.17v2.73h6.51c-.33 3.81-3.5 5.44-6.5 5.44C8.36 19.27 5 16.25 5 12c0-4.1 3.2-7.27 7.2-7.27c3.09 0 4.9 1.97 4.9 1.97L19 4.72S16.56 2 12.1 2C6.42 2 2.03 6.8 2.03 12c0 5.05 4.13 10 10.22 10c5.35 0 9.25-3.67 9.25-9.09c0-1.15-.15-1.81-.15-1.81Z"
              />
            </svg>
            Continue with Google
          </button>

          <button
            type="button"
            disabled={busy}
            onClick={() => handleOAuth("github")}
            className="w-full py-2.5 px-4 border border-white/20 bg-[#080808] hover:border-[#D4AF37] text-sm text-[#FFFFFF] flex items-center justify-center gap-3 transition-colors cursor-pointer disabled:opacity-50"
          >
            <svg width="16" height="16" viewBox="0 0 24 24" aria-hidden="true">
              <path
                fill="currentColor"
                d="M12 2A10 10 0 0 0 2 12c0 4.42 2.87 8.17 6.84 9.5c.5.08.66-.23.66-.5v-1.69c-2.77.6-3.36-1.34-3.36-1.34c-.46-1.16-1.11-1.47-1.11-1.47c-.91-.62.07-.6.07-.6c1 .07 1.53 1.03 1.53 1.03c.87 1.52 2.34 1.07 2.91.83c.09-.65.35-1.09.63-1.34c-2.22-.25-4.55-1.11-4.55-4.92c0-1.11.38-2 1.03-2.71c-.1-.25-.45-1.29.1-2.64c0 0 .84-.27 2.75 1.02c.79-.22 1.65-.33 2.5-.33s1.71.11 2.5.33c1.91-1.29 2.75-1.02 2.75-1.02c.55 1.35.2 2.39.1 2.64c.65.71 1.03 1.6 1.03 2.71c0 3.82-2.34 4.66-4.57 4.91c.36.31.69.92.69 1.85V21c0 .27.16.59.67.5C19.14 20.16 22 16.42 22 12A10 10 0 0 0 12 2Z"
              />
            </svg>
            Continue with GitHub
          </button>

          <div className="flex items-center gap-3 pt-1">
            <span className="h-[1px] flex-1 bg-white/10" />
            <span className="text-[11px] uppercase tracking-wider text-[#6E6E6E]">
              or with email
            </span>
            <span className="h-[1px] flex-1 bg-white/10" />
          </div>
        </div>
      )}

      {/* Alerts */}
      {errorMsg && (
        <div className="border border-red-500/60 bg-red-950/30 px-3.5 py-2.5 text-xs text-red-200">
          {errorMsg}
        </div>
      )}
      {infoMsg && (
        <div className="border border-[#D4AF37]/70 bg-[#141108] px-3.5 py-2.5 text-xs text-[#F5E6B3]">
          {infoMsg}
        </div>
      )}

      {/* Email Form */}
      <form onSubmit={handleSubmit} className="space-y-4">
        {tab === "join" && (
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className="block text-xs text-[#8A8A8A] mb-1.5">
                Collector Handle
              </label>
              <input
                type="text"
                required
                value={handle}
                onChange={(e) => setHandle(e.target.value)}
                placeholder="@archivist"
                className="w-full border border-white/20 bg-[#0B0B0B] px-3.5 py-2.5 text-sm text-[#F5F1E8] placeholder:text-[#5E5E5E] focus:border-[#D4AF37] focus:outline-none"
              />
            </div>
            <div>
              <label className="block text-xs text-[#8A8A8A] mb-1.5">
                Primary Category
              </label>
              <input
                type="text"
                value={interest}
                onChange={(e) => setInterest(e.target.value)}
                placeholder="Cameras, Coins..."
                className="w-full border border-white/20 bg-[#0B0B0B] px-3.5 py-2.5 text-sm text-[#F5F1E8] placeholder:text-[#5E5E5E] focus:border-[#D4AF37] focus:outline-none"
              />
            </div>
          </div>
        )}

        <div>
          <label className="block text-xs text-[#8A8A8A] mb-1.5">Email</label>
          <input
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="collector@domain.com"
            className="w-full border border-white/20 bg-[#0B0B0B] px-3.5 py-2.5 text-sm text-[#F5F1E8] placeholder:text-[#5E5E5E] focus:border-[#D4AF37] focus:outline-none"
          />
        </div>

        {(tab === "login" || tab === "join") && (
          <div>
            <div className="flex items-center justify-between mb-1.5">
              <label className="block text-xs text-[#8A8A8A]">Password</label>
              {tab === "login" && (
                <button
                  type="button"
                  onClick={() => {
                    setTab("reset");
                    setErrorMsg(null);
                    setInfoMsg(null);
                  }}
                  className="text-xs text-[#8A8A8A] hover:text-[#D4AF37] transition-colors cursor-pointer"
                >
                  Forgot password?
                </button>
              )}
            </div>
            <input
              type="password"
              required
              minLength={6}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Minimum 6 characters"
              className="w-full border border-white/20 bg-[#0B0B0B] px-3.5 py-2.5 text-sm text-[#F5F1E8] placeholder:text-[#5E5E5E] focus:border-[#D4AF37] focus:outline-none"
            />
          </div>
        )}

        <button
          type="submit"
          disabled={busy}
          className="w-full py-3 bg-[#D4AF37] hover:bg-[#E5C24F] text-[#000000] text-sm font-semibold transition-colors cursor-pointer disabled:opacity-60"
        >
          {busy
            ? "Please wait..."
            : tab === "login"
              ? "Sign In"
              : tab === "join"
                ? "Create Account"
                : tab === "magic"
                  ? "Send Magic Link"
                  : "Send Reset Email"}
        </button>

        {tab === "reset" && (
          <button
            type="button"
            onClick={() => setTab("login")}
            className="w-full py-2 text-xs text-[#8A8A8A] hover:text-[#FFFFFF] cursor-pointer"
          >
            Back to Sign In
          </button>
        )}
      </form>

      {/* Supabase Free Plan Status / Local Preview Helper */}
      <div className="pt-3 border-t border-white/10 flex items-center justify-between gap-3 text-[11px] text-[#6E6E6E]">
        <span>
          {isConfigured
            ? "Secured by Supabase Auth"
            : "Supabase Auth UI (Preview Mode)"}
        </span>
        {!isConfigured && (
          <button
            type="button"
            onClick={() => {
              signInDemo(
                email || "curator@gallector.com",
                handle || "curator"
              );
              completeAndRedirect();
            }}
            className="text-[#D4AF37] hover:underline underline-offset-4 cursor-pointer shrink-0"
          >
            Demo Sign In →
          </button>
        )}
      </div>
    </div>
  );
}
