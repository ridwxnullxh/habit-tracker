"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { logInUser } from "@/lib/auth";

export default function LoginForm() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    setError(null);

    const result = logInUser(email, password);

    if (!result.success) {
      setError(result.error);
      setLoading(false);
      return;
    }

    router.replace("/dashboard");
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      {error && (
        <div
          role="alert"
          className="flex items-center gap-2 bg-[#ffdad6] border border-[#ba1a1a]/20 text-[#ba1a1a] px-4 py-3 rounded-lg text-sm"
        >
          <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden="true" className="shrink-0">
            <circle cx="7" cy="7" r="6.5" stroke="#ba1a1a" strokeWidth="1.2"/>
            <path d="M7 4.5v3M7 9.5v.5" stroke="#ba1a1a" strokeWidth="1.2" strokeLinecap="round"/>
          </svg>
          {error}
        </div>
      )}

      <div className="space-y-1">
        <label
          htmlFor="login-email"
          className="block text-[11px] font-bold tracking-[0.1em] uppercase text-[#404040]"
        >
          Email Address
        </label>
        <input
          id="login-email"
          type="email"
          data-testid="auth-login-email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
          className="w-full px-4 py-3 bg-[#fafafa] border border-[#e5e5e5] rounded-lg text-sm text-[#0a0a0a] placeholder:text-[#909090] focus:outline-none focus:border-[#1a1a1a] transition-colors"
          placeholder="name@discipline.com"
        />
      </div>

      <div className="space-y-1">
        <div className="flex items-center justify-between">
          <label
            htmlFor="login-password"
            className="block text-[11px] font-bold tracking-[0.1em] uppercase text-[#404040]"
          >
            Password
          </label>
          <span className="text-xs text-[#404040] cursor-pointer hover:text-[#0a0a0a] transition-colors">
            Forgot?
          </span>
        </div>
        <input
          id="login-password"
          type="password"
          data-testid="auth-login-password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
          className="w-full px-4 py-3 bg-[#fafafa] border border-[#e5e5e5] rounded-lg text-sm text-[#0a0a0a] placeholder:text-[#909090] focus:outline-none focus:border-[#1a1a1a] transition-colors"
          placeholder="••••••••"
        />
      </div>

      <button
        type="submit"
        data-testid="auth-login-submit"
        disabled={loading}
        className="w-full bg-[#0a0a0a] hover:bg-[#222] disabled:opacity-50 text-white font-semibold py-3 rounded-lg transition-colors text-sm flex items-center justify-center gap-2"
      >
        {loading ? "Signing in…" : (
          <>Sign in <span aria-hidden="true">→</span></>
        )}
      </button>

      <div className="flex items-center gap-3 my-1">
        <div className="flex-1 h-px bg-[#e5e5e5]" />
        <span className="text-[11px] tracking-[0.1em] uppercase text-[#909090]">Or</span>
        <div className="flex-1 h-px bg-[#e5e5e5]" />
      </div>

      <button
        type="button"
        className="w-full border border-[#e5e5e5] hover:border-[#1a1a1a] bg-white text-[#0a0a0a] font-medium py-3 rounded-lg transition-colors text-sm flex items-center justify-center gap-2"
      >
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <rect x="3" y="3" width="8" height="8" rx="1" fill="#0a0a0a"/>
          <rect x="13" y="3" width="8" height="8" rx="1" fill="#0a0a0a"/>
          <rect x="3" y="13" width="8" height="8" rx="1" fill="#0a0a0a"/>
          <rect x="13" y="13" width="8" height="8" rx="1" fill="#0a0a0a"/>
        </svg>
        Continue with SSO
      </button>
    </form>
  );
}
