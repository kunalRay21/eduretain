import { View } from "../../lib/types";
import NavItem from "./NavItem";

export default function Sidebar({
  view,
  setView,
  className,
}: {
  view: View;
  setView: (v: View) => void;
  className?: string;
}) {
  return (
    <aside className={className || "flex flex-col h-full"}>
      <div className="flex items-center gap-4 mb-10 px-2">
        <div className="relative group">
          <div className="absolute inset-0 bg-primary/40 rounded-xl blur-lg group-hover:bg-primary/60 transition-all duration-500" />
          <div className="relative w-10 h-10 rounded-xl bg-gradient-to-br from-primary to-violet-600 flex items-center justify-center shadow-lg border border-white/20 group-hover:scale-105 transition-transform duration-300">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="22"
              height="22"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="text-white drop-shadow-md"
            >
              <path d="m12 14 4-4" />
              <path d="M3.34 19a10 10 0 1 1 17.32 0" />
            </svg>
          </div>
        </div>
        <div>
          <h2 className="text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-white via-white/90 to-white/70 tracking-tight">
            EduRetain
          </h2>
          <p className="text-[10px] uppercase tracking-widest text-primary/80 font-bold">
            Pro Learning
          </p>
        </div>
      </div>

      <nav className="flex flex-col gap-2 space-y-1 flex-1">
        <NavItem
          active={view === "dashboard"}
          onClick={() => setView("dashboard")}
          icon="grid"
        >
          Dashboard
        </NavItem>
        <NavItem
          active={view === "study"}
          onClick={() => setView("study")}
          icon="book"
        >
          Study Decks
        </NavItem>
        <NavItem
          active={view === "analytics"}
          onClick={() => setView("analytics")}
          icon="chart"
        >
          Analytics
        </NavItem>
        <NavItem
          active={view === "settings"}
          onClick={() => setView("settings")}
          icon="settings"
        >
          Settings
        </NavItem>
      </nav>

      <div className="mt-auto pt-6 border-t border-white/10">
        <div className="relative overflow-hidden flex items-center gap-3 p-3 rounded-xl bg-gradient-to-r from-white/5 to-transparent border border-white/5 hover:border-white/20 hover:from-white/10 transition-all cursor-pointer group">
          <div className="absolute inset-0 bg-primary/5 opacity-0 group-hover:opacity-100 transition-opacity" />
          <div className="relative w-10 h-10 rounded-full bg-gradient-to-tr from-violet-500 to-fuchsia-500 p-[1px] shadow-lg">
            <div className="w-full h-full rounded-full bg-black/40 backdrop-blur-sm flex items-center justify-center">
              <span className="text-sm font-bold text-white">SU</span>
            </div>
          </div>
          <div className="flex flex-col relative z-10">
            <span className="text-sm font-bold text-white group-hover:text-primary-foreground transition-colors">
              Student User
            </span>
            <div className="flex items-center gap-1.5">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
              <span className="text-xs text-muted-foreground group-hover:text-emerald-400/80 transition-colors">
                Pro Plan
              </span>
            </div>
          </div>
        </div>
      </div>
    </aside>
  );
}
