export default function SplashScreen() {
  return (
    <div
      data-testid="splash-screen"
      className="min-h-screen flex flex-col items-center justify-center bg-[#0a0a0a] relative overflow-hidden px-6"
    >
      {/* Radial ghost ring */}
      <div className="splash-ring absolute w-[340px] h-[340px] rounded-full border border-white/20" />

      {/* Centre content */}
      <div className="relative z-10 text-center">
        <h1
          className="text-[2.8rem] leading-[1.1] font-normal text-white mb-3"
          style={{ fontFamily: "'DM Serif Display', Georgia, serif" }}
        >
          Habit Tracker
        </h1>
        <p className="text-[#909090] text-sm tracking-wide">
          Build better habits
        </p>
      </div>

      {/* Bottom footer */}
      <div className="absolute bottom-10 left-0 right-0 flex flex-col items-center gap-3 px-6">
        <div className="w-[100px] h-[2px] bg-white/20 rounded-full overflow-hidden">
          <div className="load-bar h-full bg-white/70 rounded-full" />
        </div>
        <p
          className="text-[10px] tracking-[0.15em] uppercase text-[#555]"
          style={{ fontFamily: "'DM Sans', system-ui, sans-serif" }}
        >
          Version x &bull; Est. 2026
        </p>
      </div>
    </div>
  );
}
