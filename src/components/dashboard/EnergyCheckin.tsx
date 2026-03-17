import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Battery, Smile, Meh, Frown, Zap, Sun } from "lucide-react";

const moods = [
  { value: "great", label: "Great", icon: Zap, color: "text-energy" },
  { value: "good", label: "Good", icon: Sun, color: "text-recovery" },
  { value: "okay", label: "Okay", icon: Smile, color: "text-muted-foreground" },
  { value: "low", label: "Low", icon: Meh, color: "text-accent" },
  { value: "bad", label: "Bad", icon: Frown, color: "text-destructive" },
] as const;

export function EnergyCheckin() {
  const [energy, setEnergy] = useState(7);
  const [mood, setMood] = useState<string>("good");
  const [submitted, setSubmitted] = useState(false);

  if (submitted) {
    return (
      <motion.div
        initial={{ scale: 0.95, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        className="neuro-card neuro-card-recovery p-5"
      >
        <div className="text-center py-4">
          <p className="font-display text-xl text-foreground">Check-in complete ✓</p>
          <p className="text-sm text-muted-foreground mt-1">
            Your schedule has been optimized for energy level {energy}.
          </p>
        </div>
      </motion.div>
    );
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.1 }}
      className="neuro-card p-5 space-y-4"
    >
      <div className="flex items-center gap-2">
        <Battery className="w-4 h-4 text-recovery" strokeWidth={1.5} />
        <span className="text-sm font-medium text-foreground">Morning Check-in</span>
      </div>

      {/* Energy slider */}
      <div className="space-y-2">
        <div className="flex justify-between text-xs text-muted-foreground">
          <span>Energy Level</span>
          <span className="text-foreground font-medium">{energy}/10</span>
        </div>
        <input
          type="range"
          min={1}
          max={10}
          value={energy}
          onChange={(e) => setEnergy(Number(e.target.value))}
          className="w-full h-1.5 bg-secondary rounded-full appearance-none cursor-pointer accent-primary"
        />
      </div>

      {/* Mood */}
      <div className="space-y-2">
        <span className="text-xs text-muted-foreground">How are you feeling?</span>
        <div className="flex gap-2">
          {moods.map((m) => (
            <button
              key={m.value}
              onClick={() => setMood(m.value)}
              className={`flex-1 flex flex-col items-center gap-1 py-2 rounded-lg border transition-all duration-200 ${
                mood === m.value
                  ? "border-primary/50 bg-primary/10"
                  : "border-border/50 hover:border-border"
              }`}
            >
              <m.icon className={`w-4 h-4 ${m.color}`} strokeWidth={1.5} />
              <span className="text-[10px] text-muted-foreground">{m.label}</span>
            </button>
          ))}
        </div>
      </div>

      <button
        onClick={() => setSubmitted(true)}
        className="w-full py-2 rounded-lg bg-primary text-primary-foreground text-sm font-medium hover:bg-primary/90 transition-colors"
      >
        Optimize my day
      </button>
    </motion.div>
  );
}
