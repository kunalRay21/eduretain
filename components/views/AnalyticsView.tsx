import React from "react";

export default function AnalyticsView() {
  return (
    <div className="space-y-8">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          "Daily Streak",
          "Cards Learned",
          "Accuracy Rate",
          "Time per Card",
        ].map((label, i) => (
          <div
            key={label}
            className="glass-card p-6 rounded-2xl border border-white/10"
          >
            <div className="text-muted-foreground text-sm font-medium mb-2">
              {label}
            </div>
            <div className="text-2xl font-bold text-white">
              {i === 0 ? "5 Days" : i === 1 ? "142" : i === 2 ? "87%" : "12s"}
            </div>
          </div>
        ))}
      </div>
      <div className="glass-card p-8 rounded-3xl border border-white/10 h-96">
        <h3 className="text-xl font-bold text-white mb-6">Learning Velocity</h3>
        <div className="w-full h-full flex items-center justify-center text-muted-foreground">
          <span className="animate-pulse">Loading detailed chart data...</span>
          {/* Placeholder for complex chart */}
        </div>
      </div>
    </div>
  );
}
