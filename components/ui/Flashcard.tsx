"use client";
import { useState, type KeyboardEvent } from "react";
import { motion } from "framer-motion";

interface FlashcardProps {
  question: string;
  answer: string;
  onConfidence: (confidence: number, timeSpentMS: number) => void;
}

export default function Flashcard({
  question,
  answer,
  onConfidence,
}: FlashcardProps) {
  const [flipped, setFlipped] = useState(false);
  const [startTime, setStartTime] = useState<number | null>(null);

  // Start timer when card appears
  const handleShow = () => {
    setStartTime(Date.now());
  };

  // Flip card
  const handleFlip = () => {
    setFlipped(true);
    if (!startTime) handleShow();
  };

  // Handle confidence button click
  const handleConfidence = (confidence: number) => {
    if (startTime) {
      const timeSpentMS = Date.now() - startTime;
      onConfidence(confidence, timeSpentMS);
    }
    setFlipped(false);
    setStartTime(null);
  };

  return (
    <motion.div
      className="w-full max-w-xl mx-auto my-8 perspective-1000"
      style={{ perspective: 1000 }}
    >
      <motion.div
        className="relative h-80 w-full"
        style={{ transformStyle: "preserve-3d" as any }}
        initial={{ rotateY: 0 }}
        animate={{ rotateY: flipped ? 180 : 0 }}
        transition={{
          duration: 0.6,
          type: "spring",
          stiffness: 260,
          damping: 20,
        }}
        whileHover={{ scale: 1.02 }}
        whileTap={{ scale: 0.98 }}
        onClick={!flipped ? handleFlip : undefined}
        role="button"
        tabIndex={0}
        onKeyDown={(e: KeyboardEvent<HTMLDivElement>) => {
          if (e.key === "Enter" || e.key === " ") {
            if (!flipped) handleFlip();
            e.preventDefault();
          }
          if (flipped) {
            if (e.key === "1") handleConfidence(1);
            if (e.key === "2") handleConfidence(2);
            if (e.key === "3") handleConfidence(3);
            if (e.key === "4") handleConfidence(4);
          }
        }}
      >
        {/* Front face */}
        <div
          className="absolute inset-0 flex items-center justify-center rounded-2xl shadow-2xl cursor-pointer select-none 
          bg-gradient-to-br from-card via-muted to-card border border-white/10 backdrop-blur-xl"
          style={{ backfaceVisibility: "hidden" }}
        >
          {/* Decorative Elements */}
          <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-primary/50 to-transparent opacity-50"></div>

          <span className="text-2xl font-bold text-transparent bg-clip-text bg-gradient-to-br from-white to-white/70 px-8 text-center w-full leading-relaxed tracking-tight">
            {question}
          </span>
          <div className="absolute bottom-6 text-xs text-muted-foreground uppercase tracking-widest opacity-60">
            Click to Flip
          </div>
        </div>

        {/* Back face */}
        <div
          className="absolute inset-0 flex flex-col items-center justify-center rounded-2xl shadow-2xl select-none 
          bg-gradient-to-br from-indigo-950 via-slate-900 to-slate-950 border border-indigo-500/30 backdrop-blur-xl"
          style={{ transform: "rotateY(180deg)", backfaceVisibility: "hidden" }}
        >
          {/* Decorative Elements */}
          <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-secondary/50 to-transparent opacity-50"></div>

          <div className="flex-1 flex items-center justify-center w-full px-8">
            <span className="text-lg text-white/90 text-center font-medium leading-relaxed">
              {answer}
            </span>
          </div>

          <div className="w-full bg-black/20 backdrop-blur-sm p-4 rounded-b-2xl border-t border-white/5">
            <p className="text-center text-xs text-muted-foreground mb-3 font-medium uppercase tracking-wider">
              How well did you know this?
            </p>
            <div className="flex gap-3 justify-center">
              <ConfidenceButton
                color="bg-rose-500 hover:bg-rose-600"
                label="Again"
                onClick={() => handleConfidence(1)}
              />
              <ConfidenceButton
                color="bg-orange-500 hover:bg-orange-600"
                label="Hard"
                onClick={() => handleConfidence(2)}
              />
              <ConfidenceButton
                color="bg-emerald-500 hover:bg-emerald-600"
                label="Good"
                onClick={() => handleConfidence(3)}
              />
              <ConfidenceButton
                color="bg-cyan-500 hover:bg-cyan-600"
                label="Easy"
                onClick={() => handleConfidence(4)}
              />
            </div>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}

function ConfidenceButton({
  color,
  label,
  onClick,
}: {
  color: string;
  label: string;
  onClick: () => void;
}) {
  return (
    <button
      className={`px-4 py-2 text-sm font-semibold text-white rounded-lg shadow-lg flex-1 transition-all transform hover:-translate-y-0.5 active:translate-y-0 ${color}`}
      onClick={(e) => {
        e.stopPropagation();
        onClick();
      }}
    >
      {label}
    </button>
  );
}
