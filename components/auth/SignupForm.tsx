"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { signUpUser } from "@/lib/auth";

export default function SignupForm() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    setError(null);

    const result = signUpUser(email, password);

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
          htmlFor="signup-email"
          className="block text-[11px] font-bold tracking-[0.1em] uppercase text-[#404040]"
        >
          Email Address
        </label>
        <input
          id="signup-email"
          type="email"
          data-testid="auth-signup-email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
          className="w-full px-4 py-3 bg-[#fafafa] border border-[#e5e5e5] rounded-lg text-sm text-[#0a0a0a] placeholder:text-[#909090] focus:outline-none focus:border-[#1a1a1a] transition-colors"
          placeholder="name@example.com"
        />
      </div>

      <div className="space-y-1">
        <label
          htmlFor="signup-password"
          className="block text-[11px] font-bold tracking-[0.1em] uppercase text-[#404040]"
        >
          Password
        </label>
        <input
          id="signup-password"
          type="password"
          data-testid="auth-signup-password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
          className="w-full px-4 py-3 bg-[#fafafa] border border-[#e5e5e5] rounded-lg text-sm text-[#0a0a0a] placeholder:text-[#909090] focus:outline-none focus:border-[#1a1a1a] transition-colors"
          placeholder="••••••••"
        />
        <p className="text-[11px] text-[#909090] mt-1">Must be at least 8 characters long.</p>
      </div>

      <button
        type="submit"
        data-testid="auth-signup-submit"
        disabled={loading}
        className="w-full bg-[#0a0a0a] hover:bg-[#222] disabled:opacity-50 text-white font-semibold py-3 rounded-lg transition-colors text-sm flex items-center justify-center gap-2"
      >
        {loading ? "Creating account…" : (
          <>Create account <span aria-hidden="true">→</span></>
        )}
      </button>

      <div className="flex items-center gap-3 my-1">
        <div className="flex-1 h-px bg-[#e5e5e5]" />
        <span className="text-[10px] tracking-[0.12em] uppercase text-[#909090]">Or continue with</span>
        <div className="flex-1 h-px bg-[#e5e5e5]" />
      </div>

      <button
        type="button"
        className="w-full border border-[#e5e5e5] hover:border-[#1a1a1a] bg-white text-[#0a0a0a] font-medium py-3 rounded-lg transition-colors text-sm flex items-center justify-center gap-2"
      >
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4"/>
          <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/>
          <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l3.66-2.84z" fill="#FBBC05"/>
          <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"/>
        </svg>
        Continue with Google
      </button>
    </form>
  );
}
