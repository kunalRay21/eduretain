"use client";
import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

interface MCQProps {
  question: string;
  correctAnswer: string;
  options: string[];
  onConfidence: (confidence: number, timeSpentMS: number) => void;
}

export default function MCQ({
  question,
  correctAnswer,
  options,
  onConfidence,
}: MCQProps) {
  const [selected, setSelected] = useState<number | null>(null);
  const [revealed, setRevealed] = useState(false);
  const [startTime, setStartTime] = useState<number | null>(null);

  useEffect(() => {
    setStartTime(Date.now());
    setSelected(null);
    setRevealed(false);
  }, [question]);

  const handleSelect = (index: number) => {
    if (selected != null) return;
    setSelected(index);
    setRevealed(true);
  };

  const handleConfidence = (confidence: number) => {
    if (!startTime) return;
    const timeSpentMS = Date.now() - startTime;
    onConfidence(confidence, timeSpentMS);
    setSelected(null);
    setRevealed(false);
    setStartTime(null);
  };

  return (
    <div className="w-full max-w-2xl mx-auto my-4">
      <div className="rounded-2xl p-8 glass-card border border-white/10 shadow-xl relative overflow-hidden">
        {/* Subtle glow effect */}
        <div className="absolute -top-10 -right-10 w-40 h-40 bg-primary/20 blur-3xl rounded-full pointer-events-none"></div>

        <div className="text-xl font-medium text-white mb-8 relative z-10 leading-relaxed">
          {question}
        </div>

        <div className="grid gap-4 relative z-10">
          {options.map((opt, i) => {
            const isCorrect = opt === correctAnswer;
            const isSelected = selected === i;

            let buttonClass =
              "bg-white/5 border-white/10 text-muted-foreground hover:bg-white/10 hover:text-white";

            if (revealed) {
              if (isCorrect) {
                buttonClass =
                  "bg-emerald-500/20 border-emerald-500/50 text-emerald-100 shadow-[0_0_15px_rgba(16,185,129,0.2)]";
              } else if (isSelected) {
                buttonClass = "bg-rose-500/20 border-rose-500/50 text-rose-100";
              } else {
                buttonClass = "opacity-50 bg-white/5 border-transparent";
              }
            } else if (isSelected) {
              buttonClass = "ring-2 ring-primary bg-primary/10 text-white";
            }

            return (
              <motion.button
                key={i}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 }}
                className={`text-left p-4 border rounded-xl transition-all duration-200 font-medium ${buttonClass} flex items-center justify-between group`}
                onClick={() => handleSelect(i)}
                disabled={selected != null}
              >
                <span>{opt}</span>
                {revealed && isCorrect && (
                  <svg
                    className="w-5 h-5 text-emerald-400"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M5 13l4 4L19 7"
                    />
                  </svg>
                )}
                {revealed && isSelected && !isCorrect && (
                  <svg
                    className="w-5 h-5 text-rose-400"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M6 18L18 6M6 6l12 12"
                    />
                  </svg>
                )}
              </motion.button>
            );
          })}
        </div>

        <AnimatePresence>
          {revealed && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              className="mt-8 pt-6 border-t border-white/10 w-full"
            >
              <div className="flex flex-col items-center">
                <p className="text-sm text-muted-foreground mb-4 font-medium uppercase tracking-wider">
                  Rate your confidence
                </p>
                <div className="flex gap-3 w-full max-w-md">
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
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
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
      className={`px-4 py-3 text-sm font-bold text-white rounded-xl shadow-lg flex-1 transition-all transform hover:-translate-y-1 active:translate-y-0 ${color}`}
      onClick={onClick}
    >
      {label}
    </button>
  );
}
