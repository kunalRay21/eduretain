"use client";
import { useMemo } from "react";
import {
  ResponsiveContainer,
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
} from "recharts";
import { useProgressStore } from "../../stores/progressStore";

function mapConfidenceToScore(c: number) {
  switch (c) {
    case 4:
      return 1.0;
    case 3:
      return 0.8;
    case 2:
      return 0.5;
    default:
      return 0.2;
  }
}

export default function RetentionChart() {
  const events = useProgressStore((s) => s.events);

  const data = useMemo(() => {
    if (!events || events.length === 0) return [];

    // Build a simple decaying series: for each event push a point at event time with a mapped score.
    // For demo purposes we also add one small decay point 1 hour after each event.
    const points: { time: string; value: number }[] = [];
    for (let i = 0; i < events.length; i++) {
      const e = events[i];
      const score = mapConfidenceToScore(e.confidence);
      points.push({
        time: new Date(e.timestamp).toLocaleTimeString(),
        value: score,
      });

      // Add a decay point 30 minutes later to show downward slope
      const later = new Date(e.timestamp + 30 * 60 * 1000);
      points.push({
        time: later.toLocaleTimeString(),
        value: Math.max(0, score * 0.6),
      });
    }
    return points;
  }, [events]);

  if (data.length === 0) {
    return (
      <div className="w-full h-full min-h-[150px] flex items-center justify-center text-muted-foreground text-sm italic">
        No data yet — start recalling to see your retention curve.
      </div>
    );
  }

  return (
    <div className="w-full h-48">
      <ResponsiveContainer width="100%" height="100%">
        <LineChart data={data}>
          <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.1)" />
          <XAxis
            dataKey="time"
            stroke="#94A3B8"
            fontSize={12}
            tickLine={false}
            axisLine={false}
          />
          <YAxis hide domain={[0, 1]} />
          <Tooltip
            contentStyle={{
              backgroundColor: "#1e293b",
              borderColor: "rgba(255,255,255,0.15)",
              borderRadius: "12px",
              color: "#f1f5f9",
            }}
            itemStyle={{ color: "#f1f5f9" }}
            cursor={{ stroke: "rgba(255,255,255,0.1)" }}
          />
          <Line
            type="monotone"
            dataKey="value"
            stroke="#8B5CF6"
            strokeWidth={3}
            dot={{ r: 4, fill: "#8B5CF6", strokeWidth: 0 }}
            activeDot={{ r: 6, fill: "#fff" }}
          />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}
