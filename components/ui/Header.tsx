import { useProgressStore } from "../../stores/progressStore";
import { INITIAL_DATA } from "../../mock_data";
import StreakCounter from "./StreakCounter";
import XPProgressBar from "./XPProgressBar";
import { View } from "../../lib/types";

export default function Header({
  view,
  onMenuClick,
}: {
  view: View;
  onMenuClick: () => void;
}) {
  const { currentCardIndex } = useProgressStore();

  const getSubtext = () => {
    switch (view) {
      case "dashboard":
        return "Your learning progress at a glance.";
      case "study":
        return `Card ${currentCardIndex + 1} of ${INITIAL_DATA.length} • Cognitive Science`;
      case "analytics":
        return "Deep dive into your retention metrics.";
      case "settings":
        return "Manage your preferences and data.";
    }
  };

  const getTitle = () => {
    switch (view) {
      case "dashboard":
        return "Overview";
      case "study":
        return "Study Session";
      case "analytics":
        return "Performance";
      case "settings":
        return "Settings";
    }
  };

  return (
    <header className="flex flex-col md:flex-row md:items-center justify-between gap-6 glass rounded-2xl p-6 border border-white/10 shadow-2xl shadow-black/20 relative overflow-hidden">
      {/* Mobile Menu Button */}
      <button
        onClick={onMenuClick}
        className="absolute top-6 right-6 md:hidden p-2 text-white/70 hover:text-white bg-white/5 rounded-lg border border-white/10"
      >
        <svg
          width="24"
          height="24"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <line x1="3" y1="12" x2="21" y2="12"></line>
          <line x1="3" y1="6" x2="21" y2="6"></line>
          <line x1="3" y1="18" x2="21" y2="18"></line>
        </svg>
      </button>

      <div>
        <h1 className="text-3xl font-bold text-white mb-2 tracking-tight flex items-center gap-3">
          {getTitle()}
        </h1>
        <p className="text-muted-foreground text-sm md:text-base">
          {getSubtext()}
        </p>
      </div>

      {/* Gamification Stats - Visible on all pages except Settings maybe? Keeping consisten for now */}
      <div className="flex items-center gap-4 flex-wrap mt-2 md:mt-0">
        <div className="h-10 w-[1px] bg-white/10 hidden md:block"></div>
        <div className="flex gap-4 w-full md:w-auto overflow-x-auto pb-2 md:pb-0">
          <StreakCounter />
          <XPProgressBar />
        </div>
      </div>
    </header>
  );
}
