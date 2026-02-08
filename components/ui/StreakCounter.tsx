"use client";
import { useMemo } from "react";
import useProgressStore from "../../stores/progressStore";

function dayStart(ts: number) {
  const d = new Date(ts);
  d.setHours(0, 0, 0, 0);
  return d.getTime();
}

export default function StreakCounter() {
  const events = useProgressStore((s) => s.events);

  const streak = useMemo(() => {
    if (!events || events.length === 0) return 0;
    const days = new Set(events.map((e) => dayStart(e.timestamp)));
    let cursor = dayStart(Date.now());
    let count = 0;
    while (days.has(cursor)) {
      count++;
      cursor -= 24 * 60 * 60 * 1000;
    }
    return count;
  }, [events]);

  return (
    <div className="flex flex-row items-center justify-between gap-4 p-3 rounded-xl bg-white/5 border border-white/10 backdrop-blur-md min-w-[140px]">
      <div className="flex flex-col">
        <div className="text-[10px] uppercase tracking-wider font-semibold text-muted-foreground">
          Streak
        </div>
        <div className="text-xs font-medium text-muted-foreground">
          Keep it up!
        </div>
      </div>
      <div className="text-2xl font-black bg-clip-text text-transparent bg-gradient-to-r from-orange-400 to-rose-400">
        {streak}
        <span className="text-xs font-bold text-muted-foreground ml-1">d</span>
      </div>
    </div>
  );
}
