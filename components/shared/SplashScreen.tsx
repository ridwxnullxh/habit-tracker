export default function SplashScreen() {
  return (
    <div
      data-testid="splash-screen"
      className="min-h-screen flex flex-col items-center justify-center bg-emerald-950"
    >
      <div className="text-center space-y-4">
        <div className="text-6xl">✅</div>
        <h1 className="text-4xl font-bold text-white tracking-tight">
          Habit Tracker
        </h1>
        <p className="text-emerald-400 text-sm tracking-widest uppercase">
          Build better habits
        </p>
      </div>
    </div>
  );
}
