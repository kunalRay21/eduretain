import { useState } from "react";
import { useProgressStore } from "../../stores/progressStore";
import { INITIAL_DATA } from "../../mock_data";
import ModeToggle from "../ui/ModeToggle";
import { AnimatePresence, motion } from "framer-motion";
import Flashcard from "../ui/Flashcard";
import MCQ from "../ui/MCQ";
import RetentionChart from "../ui/RetentionChart";

export default function StudyView() {
  const [mode, setMode] = useState<"flashcard" | "mcq">("flashcard");
  const { currentCardIndex, nextCard, resetDeck, addEvent } =
    useProgressStore();
  const currentCard = INITIAL_DATA[currentCardIndex];
  const isDeckComplete = currentCardIndex >= INITIAL_DATA.length;

  const handleConfidence = (confidence: number, timeSpentMS: number) => {
    addEvent(confidence, timeSpentMS);
    setTimeout(() => nextCard(), 300);
  };

  return (
    <div className="flex flex-col lg:flex-row gap-8 items-start">
      <div className="flex-1 w-full flex flex-col items-center">
        {/* View Controls */}
        {!isDeckComplete && (
          <div className="w-full max-w-3xl flex justify-end mb-4">
            <ModeToggle mode={mode} setMode={setMode} />
          </div>
        )}

        <div className="w-full max-w-3xl min-h-[500px] flex items-center justify-center relative">
          <AnimatePresence mode="wait">
            {!isDeckComplete ? (
              <motion.div
                key={currentCard.id}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.3 }}
                className="w-full"
              >
                {mode === "flashcard" ? (
                  <Flashcard
                    question={currentCard.question}
                    answer={currentCard.answer}
                    onConfidence={handleConfidence}
                  />
                ) : (
                  <div className="glass-card p-6 md:p-10 rounded-3xl border border-white/10 w-full shadow-2xl">
                    <MCQ
                      question={currentCard.question}
                      correctAnswer={currentCard.answer}
                      options={
                        currentCard.options ||
                        [
                          currentCard.answer,
                          "Option B",
                          "Option C",
                          "Option D",
                        ].sort(() => Math.random() - 0.5)
                      }
                      onConfidence={handleConfidence}
                    />
                  </div>
                )}
              </motion.div>
            ) : (
              <div className="w-full flex justify-center">
                <motion.div
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="glass-card p-12 rounded-3xl border border-white/10 text-center max-w-lg w-full shadow-2xl bg-gradient-to-br from-card to-background"
                >
                  <div className="w-24 h-24 bg-emerald-500/20 rounded-full flex items-center justify-center mx-auto mb-8 ring-1 ring-emerald-500/50 shadow-[0_0_30px_rgba(16,185,129,0.2)]">
                    <svg
                      className="w-12 h-12 text-emerald-400"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={3}
                        d="M5 13l4 4L19 7"
                      />
                    </svg>
                  </div>
                  <h2 className="text-3xl font-bold text-white mb-4">
                    Session Complete!
                  </h2>
                  <p className="text-muted-foreground mb-10 text-lg">
                    You've successfully reviewed all cards in this deck.
                  </p>
                  <button
                    onClick={resetDeck}
                    className="w-full py-4 bg-gradient-to-r from-primary to-secondary hover:from-primary/90 hover:to-secondary/90 text-white rounded-xl font-bold shadow-lg shadow-primary/25 transition-all text-lg"
                  >
                    Start Over
                  </button>
                </motion.div>
              </div>
            )}
          </AnimatePresence>
        </div>
      </div>

      {/* Session Sidebar */}
      <div className="w-full lg:w-80 space-y-6 hidden xl:block">
        <div className="glass-card p-6 rounded-2xl border border-white/10">
          <h3 className="text-xs font-bold text-muted-foreground mb-4 uppercase tracking-widest">
            Session Progress
          </h3>
          <div className="space-y-4">
            <div className="flex justify-between items-center p-3 rounded-lg bg-white/5 border border-white/5">
              <span className="text-sm font-medium text-white">
                Cards Reviewed
              </span>
              <span className="text-lg font-bold text-white">
                {INITIAL_DATA.length -
                  (isDeckComplete ? 0 : INITIAL_DATA.length - currentCardIndex)}
              </span>
            </div>
            <div className="flex justify-between items-center p-3 rounded-lg bg-white/5 border border-white/5">
              <span className="text-sm font-medium text-white">Remaining</span>
              <span className="text-lg font-bold text-muted-foreground">
                {isDeckComplete ? 0 : INITIAL_DATA.length - currentCardIndex}
              </span>
            </div>
          </div>
        </div>
        <div className="glass-card p-6 rounded-2xl border border-white/10">
          <h3 className="text-xs font-bold text-muted-foreground mb-4 uppercase tracking-widest">
            Retention
          </h3>
          <RetentionChart />
        </div>
      </div>
    </div>
  );
}
