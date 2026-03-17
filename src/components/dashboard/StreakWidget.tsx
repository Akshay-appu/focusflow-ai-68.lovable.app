import { motion } from "framer-motion";
import { Flame, Star } from "lucide-react";
import { streakData } from "@/lib/mock-data";

export function StreakWidget() {
  const xpPercent = (streakData.xp / streakData.xpToNext) * 100;

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.25 }}
      className="neuro-card p-5"
    >
      <div className="flex items-center justify-between mb-3">
        <h3 className="text-sm font-medium text-foreground">Streak & Progress</h3>
        <div className="flex items-center gap-1">
          <Flame className="w-4 h-4 text-energy" strokeWidth={1.5} />
          <span className="text-sm font-semibold text-energy">{streakData.currentStreak}</span>
        </div>
      </div>

      {/* Level bar */}
      <div className="space-y-1 mb-4">
        <div className="flex justify-between text-[10px] text-muted-foreground">
          <span>Level {streakData.level}</span>
          <span>{streakData.xp} / {streakData.xpToNext} XP</span>
        </div>
        <div className="h-1.5 bg-secondary rounded-full overflow-hidden">
          <motion.div
            className="h-full bg-primary rounded-full"
            initial={{ width: 0 }}
            animate={{ width: `${xpPercent}%` }}
            transition={{ duration: 1, ease: [0.2, 0.8, 0.2, 1] }}
          />
        </div>
      </div>

      {/* Badges */}
      <div className="flex gap-2">
        {streakData.badges.map((badge) => (
          <div
            key={badge.name}
            className={`flex flex-col items-center gap-1 flex-1 py-2 rounded-lg border transition-all ${
              badge.earned ? "border-border/50 bg-secondary/50" : "border-border/20 opacity-30"
            }`}
            title={badge.name}
          >
            <span className="text-base">{badge.icon}</span>
            <span className="text-[9px] text-muted-foreground">{badge.name}</span>
          </div>
        ))}
      </div>
    </motion.div>
  );
}
