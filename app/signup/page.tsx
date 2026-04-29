import Link from "next/link";
import SignupForm from "@/components/auth/SignupForm";

export default function SignupPage() {
  return (
    <main className="min-h-screen bg-white flex flex-col pb-8">
      {/* Logo icon */}
      <div className="flex flex-col items-center pt-10 pb-4">
        <div className="w-12 h-12 bg-[#0a0a0a] rounded-xl flex items-center justify-center mb-4">
          <svg width="22" height="22" viewBox="0 0 22 22" fill="none" aria-hidden="true">
            <circle cx="11" cy="11" r="9.5" stroke="white" strokeWidth="1.5" />
            <path d="M7 11.5l3 3 5.5-6" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </div>
        <h1
          className="text-[1.9rem] font-normal text-[#0a0a0a] leading-tight mb-1"
          style={{ fontFamily: "'DM Serif Display', Georgia, serif" }}
        >
          Get started
        </h1>
        <p className="text-sm text-[#909090]">Design your discipline.</p>
      </div>

      {/* Form card */}
      <div className="px-5 max-w-md w-full mx-auto">
        <div className="bg-white border border-[#e5e5e5] rounded-2xl p-6">
          <SignupForm />
        </div>

        <p className="text-center text-sm text-[#404040] mt-5">
          Already have an account?{" "}
          <Link
            href="/login"
            className="font-semibold text-[#0a0a0a] underline underline-offset-2 hover:opacity-70 transition-opacity"
          >
            Sign in
          </Link>
        </p>

        {/* Bottom image collage strip */}
        <div className="flex gap-3 mt-7">
          <div className="relative flex-1 aspect-[4/3] rounded-xl overflow-hidden bg-[#0a0a0a] flex items-end p-3">
            <div
              className="w-full h-full absolute inset-0"
              style={{
                background: "linear-gradient(135deg, #1a1a1a 0%, #3a3a3a 100%)",
              }}
            />
            <span
              className="relative z-10 text-[9px] tracking-[0.15em] uppercase text-white/60"
              style={{ fontFamily: "'DM Sans', system-ui, sans-serif" }}
            >
              01 / Discipline
            </span>
          </div>
          <div className="w-[100px] aspect-[4/3] rounded-xl bg-[#f5f5f5] border border-[#e5e5e5] flex flex-col items-center justify-center gap-1 p-3">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true">
              <rect x="3" y="3" width="18" height="18" rx="2" stroke="#0a0a0a" strokeWidth="1.5"/>
              <path d="M8 12h8M12 8v8" stroke="#0a0a0a" strokeWidth="1.5" strokeLinecap="round"/>
            </svg>
            <span
              className="text-[8px] tracking-[0.15em] uppercase text-[#0a0a0a] text-center leading-tight"
              style={{ fontFamily: "'DM Sans', system-ui, sans-serif" }}
            >
              Track Every Second
            </span>
          </div>
        </div>
      </div>

      {/* Bottom legal */}
      <div className="mt-8 px-5 max-w-md w-full mx-auto">
        <p className="text-center text-[10px] tracking-[0.08em] uppercase text-[#909090] leading-relaxed">
          By joining, you agree to our{" "}
          <span className="underline cursor-pointer hover:text-[#0a0a0a] transition-colors">Terms of Service</span>{" "}
          and{" "}
          <span className="underline cursor-pointer hover:text-[#0a0a0a] transition-colors">Privacy Policy</span>.
        </p>
      </div>
    </main>
  );
}
