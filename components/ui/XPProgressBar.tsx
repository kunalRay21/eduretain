"use client";
import useProgressStore from "../../stores/progressStore";
import { useMemo } from "react";

const XP_MAP: Record<number, number> = {
  1: 0,
  2: 2,
  3: 5,
  4: 10,
};

export default function XPProgressBar() {
  const events = useProgressStore((s) => s.events);

  const { totalXP, level, progress } = useMemo(() => {
    const total = events.reduce(
      (acc, e) => acc + (XP_MAP[e.confidence] ?? 0),
      0,
    );
    const lvl = Math.floor(total / 100);
    const prog = total % 100;
    return { totalXP: total, level: lvl, progress: prog };
  }, [events]);

  return (
    <div className="w-full min-w-[200px]">
      <div className="flex items-center justify-between text-xs font-medium text-muted-foreground mb-2">
        <span className="text-white">Level {level}</span>
        <span>{totalXP} XP</span>
      </div>
      <div className="h-2.5 bg-white/10 rounded-full overflow-hidden shadow-inner border border-white/5">
        <div
          className="h-full rounded-full shadow-[0_0_10px_rgba(139,92,246,0.5)]"
          style={{
            width: `${progress}%`,
            transition: "width 500ms cubic-bezier(0.4, 0, 0.2, 1)",
            background: "linear-gradient(90deg, #3B82F6, #8B5CF6, #EC4899)",
          }}
        />
      </div>
    </div>
  );
}
