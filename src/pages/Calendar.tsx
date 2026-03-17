import { motion } from "framer-motion";
import { mockWeeklyData } from "@/lib/mock-data";

const days = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];
const hours = Array.from({ length: 12 }, (_, i) => `${i + 7}:00`);

const CalendarPage = () => {
  return (
    <div className="p-6 md:p-8 max-w-[1000px] mx-auto space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-3xl font-display text-foreground">Weekly Planner</h1>
        <span className="text-sm text-muted-foreground">March 2026</span>
      </div>

      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        className="neuro-card p-4 overflow-x-auto"
      >
        <div className="min-w-[700px]">
          {/* Header */}
          <div className="grid grid-cols-8 gap-1 mb-2">
            <div className="text-[10px] text-muted-foreground py-1" />
            {days.map((d) => (
              <div key={d} className="text-[10px] text-muted-foreground text-center py-1 font-medium">
                {d}
              </div>
            ))}
          </div>
          {/* Grid */}
          {hours.map((h) => (
            <div key={h} className="grid grid-cols-8 gap-1">
              <div className="text-[10px] text-muted-foreground py-2 pr-2 text-right">{h}</div>
              {days.map((d) => {
                const hasEvent = Math.random() > 0.7;
                return (
                  <div
                    key={`${h}-${d}`}
                    className={`py-2 border border-border/30 rounded text-[10px] text-center cursor-pointer hover:bg-secondary/50 transition-colors ${
                      hasEvent ? "bg-primary/10 border-primary/20 text-primary" : ""
                    }`}
                  >
                    {hasEvent ? "Focus" : ""}
                  </div>
                );
              })}
            </div>
          ))}
        </div>
      </motion.div>
    </div>
  );
};

export default CalendarPage;
