import { useProgressStore } from "../../stores/progressStore";
import RetentionChart from "../ui/RetentionChart";
import { View } from "../../lib/types";

export default function DashboardView({
  setView,
}: {
  setView: (v: View) => void;
}) {
  const { events } = useProgressStore();

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 text-foreground">
      {/* Main Content Area: Left 2/3 */}
      <div className="lg:col-span-2 flex flex-col gap-6">
        {/* Retention Trend Chart - Enhanced */}
        <div className="">
          <div className="flex items-center justify-between mb-8  relative z-10">
            <h3 className="text-2xl font-bold text-white flex items-center gap-3">
              <span className="w-1.5 h-10 rounded-full bg-gradient-to-b from-primary to-primary/50"></span>
              <span className="bg-gradient-to-r from-white to-white/80 bg-clip-text text-transparent">
                Retention Trend
              </span>
            </h3>
            <select className="bg-black/30 backdrop-blur-xl border border-white/20 rounded-xl text-sm px-4 py-2.5 text-white/90 outline-none hover:bg-black/40 transition-all cursor-pointer focus:ring-2 focus:ring-primary/50">
              <option>Last 7 Days</option>
              <option>Last 30 Days</option>
              <option>Last 90 Days</option>
            </select>
          </div>
          <div className="flex-1 w-full relative h-auto">
            <RetentionChart />
          </div>
        </div>

        {/* Knowledge Base Upload - More Engaging */}
        <div className="">
          {/* Animated background gradient */}
          <div className="absolute -bottom-24 -left-24 w-64 h-64 bg-secondary/20 rounded-full blur-3xl group-hover:bg-secondary/30 transition-all duration-700" />

          <h3 className="text-2xl font-bold text-white mb-6 flex items-center gap-3 relative z-10">
            <span className="w-1.5 h-10 rounded-full bg-gradient-to-b from-secondary to-secondary/50"></span>
            <span className="bg-gradient-to-r from-white to-white/80 bg-clip-text text-transparent">
              Knowledge Base
            </span>
          </h3>

          <div className="flex-1 relative z-10 border-2 border-dashed border-white/20 rounded-2xl p-12 flex flex-col items-center justify-center text-center hover:border-primary/40 hover:bg-white/5 transition-all duration-300 cursor-pointer group/upload bg-black/20 backdrop-blur-sm">
            {/* Icon with animated ring */}
            <div className="relative mb-6">
              <div className="absolute inset-0 bg-primary/20 rounded-full blur-xl group-hover/upload:blur-2xl group-hover/upload:bg-primary/30 transition-all"></div>
              <div className="relative w-20 h-20 rounded-full bg-gradient-to-br from-white/10 to-white/5 flex items-center justify-center group-hover/upload:scale-110 group-hover/upload:rotate-6 transition-all duration-300 border border-white/10">
                <svg
                  className="w-10 h-10 text-white/60 group-hover/upload:text-white transition-colors"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12"
                  />
                </svg>
              </div>
            </div>

            <p className="text-xl font-semibold text-white mb-2">
              Upload Study Materials
            </p>
            <p className="text-sm text-white/60 max-w-[280px] mb-6">
              Drop your PDFs, docs, or notes here to auto-generate flashcards
              with AI
            </p>

            <button className="px-8 py-3 rounded-xl bg-gradient-to-r from-primary to-primary/80 hover:from-primary/90 hover:to-primary/70 text-white font-semibold transition-all duration-300 border border-white/10 hover:scale-105 hover:shadow-lg hover:shadow-primary/25">
              Browse Files
            </button>
          </div>
        </div>
      </div>

      {/* Stats Column: Right 1/3 - FIXED HEIGHT DISTRIBUTION */}
      <div className="flex flex-col gap-6 h-full">
        {/* Stats Cards Container - grouped together */}
        <div className="flex flex-col gap-4 flex-1">
          {/* Stats Card 1 - Total Reviews */}
          <div className="flex-1 glass-card p-6 rounded-2xl border border-white/10 bg-gradient-to-br from-violet-500/10 to-transparent hover:from-violet-500/20 transition-all duration-300 group relative overflow-hidden flex flex-col justify-center">
            <div className="absolute top-0 right-0 w-32 h-32 bg-violet-500/10 rounded-full blur-3xl group-hover:bg-violet-500/20 transition-all" />
            <div className="relative z-10">
              <div className="flex justify-between items-start mb-2">
                <p className="text-sm font-medium text-white/60">
                  Total Reviews
                </p>
                <div className="p-2 rounded-lg bg-violet-500/10 text-violet-300">
                  <svg
                    className="w-4 h-4"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2"
                    />
                  </svg>
                </div>
              </div>
              <p className="text-4xl font-bold text-white tracking-tight">
                {events.length}
              </p>
              <div className="mt-2 flex items-center gap-2 text-xs font-medium text-emerald-400 bg-emerald-400/10 px-2 py-1 rounded-full w-fit">
                <span>↑ 12% vs last week</span>
              </div>
            </div>
          </div>

          {/* Stats Card 2 - Cards Mastered */}
          <div className="flex-1 glass-card p-6 rounded-2xl border border-white/10 bg-gradient-to-br from-emerald-500/10 to-transparent hover:from-emerald-500/20 transition-all duration-300 group relative overflow-hidden flex flex-col justify-center">
            <div className="absolute top-0 right-0 w-32 h-32 bg-emerald-500/10 rounded-full blur-3xl group-hover:bg-emerald-500/20 transition-all" />
            <div className="relative z-10">
              <div className="flex justify-between items-start mb-2">
                <p className="text-sm font-medium text-white/60">Mastered</p>
                <div className="p-2 rounded-lg bg-emerald-500/10 text-emerald-300">
                  <svg
                    className="w-4 h-4"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
                    />
                  </svg>
                </div>
              </div>
              <p className="text-4xl font-bold text-white tracking-tight">
                {events.filter((e) => e.confidence === 4).length}
              </p>
              <div className="mt-2 flex items-center gap-2 text-xs font-medium text-emerald-400 bg-emerald-400/10 px-2 py-1 rounded-full w-fit">
                <span>🔥 Superior Retention</span>
              </div>
            </div>
          </div>

          {/* Stats Card 3 - Study Time */}
          <div className="flex-1 glass-card p-6 rounded-2xl border border-white/10 bg-gradient-to-br from-blue-500/10 to-transparent hover:from-blue-500/20 transition-all duration-300 group relative overflow-hidden flex flex-col justify-center">
            <div className="absolute top-0 right-0 w-32 h-32 bg-blue-500/10 rounded-full blur-3xl group-hover:bg-blue-500/20 transition-all" />
            <div className="relative z-10">
              <div className="flex justify-between items-start mb-2">
                <p className="text-sm font-medium text-white/60">Study Time</p>
                <div className="p-2 rounded-lg bg-blue-500/10 text-blue-300">
                  <svg
                    className="w-4 h-4"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"
                    />
                  </svg>
                </div>
              </div>
              <p className="text-4xl font-bold text-white tracking-tight">
                {Math.round(
                  events.reduce((acc, e) => acc + e.timeSpentMS, 0) / 60000,
                )}
                <span className="text-xl ml-1 text-white/50 font-medium">
                  min
                </span>
              </p>
              <div className="mt-2 flex items-center gap-2 text-xs font-medium text-blue-400 bg-blue-400/10 px-2 py-1 rounded-full w-fit">
                <span>Target: 30m</span>
              </div>
            </div>
          </div>
        </div>

        {/* CTA Button - Naturally fills remaining space */}
        <button
          onClick={() => setView("study")}
          className="flex-1 glass-card p-8 rounded-2xl border border-primary/30 hover:border-primary/60 bg-gradient-to-br from-primary/20 via-primary/10 to-transparent hover:from-primary/30 hover:via-primary/20 transition-all duration-300 group relative overflow-hidden cursor-pointer min-h-[200px] flex flex-col justify-center items-center shadow-lg shadow-primary/10"
        >
          {/* Animated gradient background */}
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-primary/10 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
          <div className="absolute inset-0 bg-primary/5 blur-3xl group-hover:bg-primary/10 transition-all" />

          <div className="relative z-10 flex flex-col items-center justify-center gap-4">
            <div className="relative">
              <div className="absolute inset-0 bg-primary/40 blur-xl rounded-full animate-pulse group-hover:bg-primary/60 transition-colors" />
              <div className="w-16 h-16 rounded-full bg-gradient-to-br from-white to-white/90 flex items-center justify-center group-hover:scale-110 group-hover:rotate-12 transition-all duration-300 shadow-xl relative z-10">
                <svg
                  className="w-8 h-8 text-primary"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2.5}
                    d="M14.752 11.168l-3.197-2.132A1 1 0 0010 9.87v4.263a1 1 0 001.555.832l3.197-2.132a1 1 0 000-1.664z"
                  />
                </svg>
              </div>
            </div>

            <div className="text-center space-y-1">
              <p className="text-white font-bold text-2xl tracking-tight">
                Start Session
              </p>
              <p className="text-sm text-primary-foreground/80 font-medium">
                <span className="text-white font-bold">10</span> cards due today
              </p>
            </div>
          </div>
        </button>
      </div>
    </div>
  );
}
