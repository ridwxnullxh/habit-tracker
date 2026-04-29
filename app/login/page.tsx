import Image from "next/image";
import Link from "next/link";
import LoginForm from "@/components/auth/LoginForm";

export default function LoginPage() {
  return (
    <main className="min-h-screen bg-white flex flex-col">
      {/* Top header bar */}
      <header className="flex items-center gap-2 px-5 py-4 border-b border-[#e5e5e5]">
        <svg width="18" height="18" viewBox="0 0 18 18" fill="none" aria-hidden="true">
          <circle cx="9" cy="9" r="8" stroke="#0a0a0a" strokeWidth="1.5" />
          <path d="M5.5 9.5l2.5 2.5 4.5-5" stroke="#0a0a0a" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
        <span
          className="text-sm font-semibold text-[#0a0a0a] tracking-tight"
          style={{ fontFamily: "'DM Serif Display', Georgia, serif" }}
        >
          Habit Tracker
        </span>
      </header>

      {/* Hero image */}
      <div className="relative w-full aspect-[4/3] max-h-[260px] overflow-hidden">
        <Image
          src="/login-hero.png"
          alt="An open journal on a dark surface — editorial"
          fill
          className="object-cover"
          priority
        />
      </div>

      {/* Form card */}
      <div className="flex-1 flex flex-col px-5 py-8 max-w-md w-full mx-auto">
        <div className="bg-white border border-[#e5e5e5] rounded-2xl p-6">
          <h1
            className="text-[2rem] leading-[1.1] font-normal text-[#0a0a0a] mb-1"
            style={{ fontFamily: "'DM Serif Display', Georgia, serif" }}
          >
            Welcome back
          </h1>
          <p className="text-sm text-[#909090] mb-6">
            Continue your pursuit of intentional discipline.
          </p>
          <LoginForm />
        </div>

        <p className="text-center text-sm text-[#404040] mt-6">
          Don&apos;t have an account?{" "}
          <Link
            href="/signup"
            className="font-semibold text-[#0a0a0a] underline underline-offset-2 hover:opacity-70 transition-opacity"
          >
            Sign up
          </Link>
        </p>
      </div>

      {/* Footer */}
      <footer className="px-5 py-5 border-t border-[#e5e5e5]">
        <p className="text-center text-[10px] tracking-[0.12em] uppercase text-[#909090]">
          &copy; 2024 Habit Tracker / Est. 2024
        </p>
        <div className="flex justify-center gap-6 mt-2">
          {["Privacy", "Terms", "Archive"].map((l) => (
            <span key={l} className="text-[10px] tracking-[0.1em] uppercase text-[#909090] cursor-pointer hover:text-[#0a0a0a] transition-colors">{l}</span>
          ))}
        </div>
      </footer>
    </main>
  );
}
