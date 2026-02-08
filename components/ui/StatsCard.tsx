import React from "react";

export default function StatsCard({
  label,
  value,
  subValue,
  icon,
  color = "text-white",
}: {
  label: string;
  value: string;
  subValue?: string;
  icon?: React.ReactNode;
  color?: string;
}) {
  return (
    <div className="glass-card p-6 rounded-2xl border border-white/10 flex flex-col justify-center relative overflow-hidden group hover:border-white/20 transition-colors">
      <div
        className={`absolute top-4 right-4 p-2 rounded-lg bg-white/5 ${color} opacity-50 group-hover:opacity-100 transition-opacity`}
      >
        <svg
          className="w-6 h-6"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
        >
          {icon}
        </svg>
      </div>
      <div className={`text-3xl font-bold mb-1 ${color}`}>{value}</div>
      <div className="text-sm text-muted-foreground font-medium">{label}</div>
      {subValue && <div className="text-xs text-white/40 mt-2">{subValue}</div>}
    </div>
  );
}
