import { useProgressStore } from "../../stores/progressStore";

export default function SettingsView() {
  const { clear } = useProgressStore();
  return (
    <div className="max-w-2xl mx-auto space-y-8">
      <div className="glass-card p-8 rounded-3xl border border-white/10">
        <h3 className="text-xl font-bold text-white mb-6 border-b border-white/10 pb-4">
          Theme & Preferences
        </h3>
        <div className="space-y-6">
          <div className="flex justify-between items-center">
            <div>
              <div className="font-medium text-white">Dark Mode</div>
              <div className="text-sm text-muted-foreground">
                Enable nebula dark theme
              </div>
            </div>
            <div className="w-12 h-6 rounded-full bg-primary/20 border border-primary/50 relative">
              <div className="absolute right-1 top-1 w-4 h-4 rounded-full bg-primary"></div>
            </div>
          </div>
        </div>
      </div>

      <div className="glass-card p-8 rounded-3xl border border-white/10">
        <h3 className="text-xl font-bold text-white mb-6 border-b border-white/10 pb-4">
          Data Management
        </h3>
        <div className="space-y-4">
          <p className="text-sm text-muted-foreground">
            Resetting will clear all your study history and streaks. This action
            cannot be undone.
          </p>
          <button
            onClick={() => {
              if (confirm("Are you sure?")) clear();
            }}
            className="px-6 py-3 rounded-xl bg-red-500/10 text-red-400 border border-red-500/20 hover:bg-red-500/20 transition-colors font-medium"
          >
            Reset All Progress
          </button>
        </div>
      </div>
    </div>
  );
}
