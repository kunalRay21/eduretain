"use client";
import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Sidebar from "../components/ui/Sidebar";
import Header from "../components/ui/Header";
import DashboardView from "../components/views/DashboardView";
import StudyView from "../components/views/StudyView";
import AnalyticsView from "../components/views/AnalyticsView";
import SettingsView from "../components/views/SettingsView";
import { View } from "../lib/types";

export default function Home() {
  const [view, setView] = useState<View>("dashboard");
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  // Hydration fix
  const [isClient, setIsClient] = useState(false);
  useEffect(() => setIsClient(true), []);

  if (!isClient) return null;

  return (
    <div className="flex min-h-screen font-sans text-foreground bg-[url('/grid.svg')] bg-fixed selection:bg-primary/30">
      {/* Desktop Sidebar */}
      <Sidebar
        view={view}
        setView={setView}
        className="hidden md:flex flex-col w-64 glass border-r border-white/10 p-6 fixed h-full z-20"
      />

      {/* Mobile Sidebar Overlay */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setMobileMenuOpen(false)}
              className="fixed inset-0 bg-black/60 backdrop-blur-sm z-40 md:hidden"
            />
            <motion.div
              initial={{ x: "-100%" }}
              animate={{ x: 0 }}
              exit={{ x: "-100%" }}
              transition={{ type: "spring", damping: 25, stiffness: 200 }}
              className="fixed inset-y-0 left-0 w-3/4 max-w-sm glass border-r border-white/10 p-6 z-50 md:hidden flex flex-col"
            >
              <Sidebar
                view={view}
                setView={(v) => {
                  setView(v);
                  setMobileMenuOpen(false);
                }}
              />
            </motion.div>
          </>
        )}
      </AnimatePresence>

      {/* Main Content */}
      <main className="flex-1 md:ml-64 flex flex-col p-4 md:p-8 relative z-10 max-w-7xl mx-auto w-full overflow-x-hidden">
        {/* Header */}
        <Header view={view} onMenuClick={() => setMobileMenuOpen(true)} />

        {/* Content Area */}
        <div className="mt-8">
          <AnimatePresence mode="wait">
            <motion.div
              key={view}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.2 }}
            >
              {view === "dashboard" && <DashboardView setView={setView} />}
              {view === "study" && <StudyView />}
              {view === "analytics" && <AnalyticsView />}
              {view === "settings" && <SettingsView />}
            </motion.div>
          </AnimatePresence>
        </div>
      </main>
    </div>
  );
}
