"use client";
import React from "react";

type Mode = "flashcard" | "mcq";

export default function ModeToggle({
  mode,
  setMode,
}: {
  mode: Mode;
  setMode: (m: Mode) => void;
}) {
  return (
    <div className="inline-flex items-center rounded-xl bg-black/40 p-1 shadow-inner border border-white/5">
      <button
        className={`px-4 py-2 rounded-lg text-sm font-medium transition-all duration-300 ${
          mode === "flashcard"
            ? "bg-gradient-to-br from-primary to-violet-600 text-white shadow-lg shadow-primary/25 skew-x-0"
            : "text-muted-foreground hover:text-white hover:bg-white/5"
        }`}
        onClick={() => setMode("flashcard")}
      >
        Flashcard
      </button>
      <button
        className={`ml-1 px-4 py-2 rounded-lg text-sm font-medium transition-all duration-300 ${
          mode === "mcq"
            ? "bg-gradient-to-br from-primary to-violet-600 text-white shadow-lg shadow-primary/25"
            : "text-muted-foreground hover:text-white hover:bg-white/5"
        }`}
        onClick={() => setMode("mcq")}
      >
        Quiz Mode
      </button>
    </div>
  );
}
