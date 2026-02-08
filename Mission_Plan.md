Mission Plan: EduRetain Flashcard Platform

1. Project Identity & Architecture
   Core Goal: Build a Quizlet-like research tool to analyze Spaced Repetition vs. MCQ learning.

Frontend: Next.js 15 (App Router), Tailwind CSS, Framer Motion.

State Management: Zustand (for session tracking and timers).

Data Visualization: Recharts (for the "Forgetting Curve" and "Mastery Heatmaps").

Storage: PostgreSQL (via Supabase) – Phase 1 uses local mock data only.

2. Tech Stack Rules (Standard Operating Procedures)
   Atomic Components: Build UI components in /components/ui first. Do not attach logic until the visual state is verified.

Research Metric Tracking: Every card interaction must track timeSpentMS and confidenceLevel (1-4).

No Hallucinations: Do not implement features not listed here (e.g., social login, AI image generation).

Clean Diffing: Agent must commit changes incrementally after each Task completion.

3. Implementation Task List (Sequential Execution)
   Task 1: Scaffolding & Layout
   Instruction to Agent: Initialize the Next.js environment. Create a dashboard with a Sidebar. Sidebar must include: Dashboard, Study Decks, Analytics. Use a "Slate & Indigo" academic theme.

Task 2: The Core Study Engine
Instruction to Agent: Create a Flashcard component using Framer Motion for a 3D flip effect. Implement 4 "Confidence Buttons" on the back: Again, Hard, Good, Easy. Constraint: The component must record the exact milliseconds elapsed from the card appearing to a button being clicked.

Task 3: The Research Dashboard
Instruction to Agent: Use Recharts to create a "Retention Progress" graph. It should show a decaying line (forgetting) that spikes back up when a user completes a "Good" or "Easy" review.

Task 4: Mode Comparison Feature
Instruction to Agent: Build a toggle to switch a deck between "Flashcard Mode" (Recall) and "MCQ Mode" (Recognition). Ensure both modes update the same user progress data.

Task 5: Gamification UI
Instruction to Agent: Implement a StreakCounter and an XPProgressBar. XP is calculated as: Again=0, Hard=2, Good=5, Easy=10.

4. Initial Mock Data (Ref: mock_data.ts)
   TypeScript
   export const INITIAL_DATA = [
   {
   id: "research-01",
   question: "What is Active Recall?",
   answer: "The process of retrieving information from memory without looking at the source.",
   category: "Cognitive Science"
   }
   ];
