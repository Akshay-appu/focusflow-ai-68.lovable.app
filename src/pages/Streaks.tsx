import { StreakWidget } from "@/components/dashboard/StreakWidget";
import { streakData } from "@/lib/mock-data";
import { motion } from "framer-motion";
import { Target, Clock, CheckCircle2, Flame } from "lucide-react";

const stats = [
  { label: "Current Streak", value: `${streakData.currentStreak} days`, icon: Flame, color: "text-energy" },
  { label: "Longest Streak", value: `${streakData.longestStreak} days`, icon: Target, color: "text-primary" },
  { label: "Total Focus", value: `${streakData.totalFocusHours}h`, icon: Clock, color: "text-recovery" },
  { label: "Tasks Done", value: String(streakData.tasksCompleted), icon: CheckCircle2, color: "text-energy" },
];

const StreaksPage = () => {
  return (
    <div className="p-6 md:p-8 max-w-[800px] mx-auto space-y-6">
      <h1 className="text-3xl font-display text-foreground">Streaks & Achievements</h1>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
        {stats.map((s, i) => (
          <motion.div
            key={s.label}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.05 }}
            className="neuro-card p-4 text-center"
          >
            <s.icon className={`w-5 h-5 mx-auto mb-2 ${s.color}`} strokeWidth={1.5} />
            <p className="text-lg font-semibold text-foreground">{s.value}</p>
            <p className="text-[10px] text-muted-foreground">{s.label}</p>
          </motion.div>
        ))}
      </div>

      <StreakWidget />
    </div>
  );
};

export default StreaksPage;
