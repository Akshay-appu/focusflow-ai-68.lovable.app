import { PomodoroWidget } from "@/components/dashboard/PomodoroWidget";

const FocusPage = () => {
  return (
    <div className="p-6 md:p-8 max-w-[600px] mx-auto space-y-6">
      <h1 className="text-3xl font-display text-foreground">Focus Timer</h1>
      <p className="text-sm text-muted-foreground">
        Enter a deep work session. The interface adapts to minimize distractions.
      </p>
      <PomodoroWidget />
      <div className="neuro-card p-5 space-y-3">
        <h3 className="text-sm font-medium text-foreground">Session Log</h3>
        <div className="space-y-2 text-xs text-muted-foreground">
          <div className="flex justify-between py-2 border-b border-border/50">
            <span>ML Pipeline Review</span>
            <span>25 min · Completed</span>
          </div>
          <div className="flex justify-between py-2 border-b border-border/50">
            <span>API Documentation</span>
            <span>25 min · Completed</span>
          </div>
          <div className="flex justify-between py-2">
            <span>Code Review</span>
            <span>15 min · Interrupted</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default FocusPage;
