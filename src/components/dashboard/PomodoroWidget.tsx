import { useState, useEffect, useRef, useCallback } from "react";
import { motion } from "framer-motion";
import { Play, Pause, RotateCcw } from "lucide-react";

const FOCUS_TIME = 25 * 60;
const BREAK_TIME = 5 * 60;

export function PomodoroWidget() {
  const [timeLeft, setTimeLeft] = useState(FOCUS_TIME);
  const [isRunning, setIsRunning] = useState(false);
  const [mode, setMode] = useState<"focus" | "break">("focus");
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);

  const clearTimer = useCallback(() => {
    if (intervalRef.current) {
      clearInterval(intervalRef.current);
      intervalRef.current = null;
    }
  }, []);

  useEffect(() => {
    if (isRunning && timeLeft > 0) {
      intervalRef.current = setInterval(() => {
        setTimeLeft((t) => t - 1);
      }, 1000);
    } else if (timeLeft === 0) {
      clearTimer();
      setIsRunning(false);
      if (mode === "focus") {
        setMode("break");
        setTimeLeft(BREAK_TIME);
      } else {
        setMode("focus");
        setTimeLeft(FOCUS_TIME);
      }
    }
    return clearTimer;
  }, [isRunning, timeLeft, mode, clearTimer]);

  const minutes = Math.floor(timeLeft / 60);
  const seconds = timeLeft % 60;
  const progress = mode === "focus"
    ? (FOCUS_TIME - timeLeft) / FOCUS_TIME
    : (BREAK_TIME - timeLeft) / BREAK_TIME;

  const circumference = 2 * Math.PI * 44;
  const offset = circumference - progress * circumference;
  const color = mode === "focus" ? "hsl(var(--focus))" : "hsl(var(--recovery))";

  const reset = () => {
    clearTimer();
    setIsRunning(false);
    setTimeLeft(mode === "focus" ? FOCUS_TIME : BREAK_TIME);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.2 }}
      className={`neuro-card p-5 ${isRunning ? (mode === "focus" ? "neuro-card-focus" : "neuro-card-recovery") : ""}`}
    >
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-sm font-medium text-foreground">
          {mode === "focus" ? "Focus Session" : "Break Time"}
        </h3>
        <span className={`text-[10px] px-2 py-0.5 rounded font-medium ${
          mode === "focus" ? "bg-focus/10 text-focus" : "bg-recovery/10 text-recovery"
        }`}>
          {mode === "focus" ? "DEEP WORK" : "RECOVERY"}
        </span>
      </div>

      <div className="flex flex-col items-center gap-4">
        <div className={`relative ${isRunning ? "focus-pulse-active" : ""}`}>
          <svg width={100} height={100} className="-rotate-90">
            <circle cx={50} cy={50} r={44} fill="none" stroke="hsl(var(--muted))" strokeWidth={4} />
            <motion.circle
              cx={50} cy={50} r={44} fill="none"
              stroke={color}
              strokeWidth={4}
              strokeLinecap="round"
              strokeDasharray={circumference}
              animate={{ strokeDashoffset: offset }}
              transition={{ duration: 0.5 }}
            />
          </svg>
          <div className="absolute inset-0 flex items-center justify-center">
            <span className="text-xl font-semibold text-foreground tabular-nums font-body">
              {String(minutes).padStart(2, "0")}:{String(seconds).padStart(2, "0")}
            </span>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <button
            onClick={() => setIsRunning(!isRunning)}
            className="w-10 h-10 rounded-full bg-primary flex items-center justify-center hover:bg-primary/90 transition-colors"
          >
            {isRunning ? (
              <Pause className="w-4 h-4 text-primary-foreground" strokeWidth={1.5} />
            ) : (
              <Play className="w-4 h-4 text-primary-foreground ml-0.5" strokeWidth={1.5} />
            )}
          </button>
          <button
            onClick={reset}
            className="w-10 h-10 rounded-full bg-secondary flex items-center justify-center hover:bg-secondary/80 transition-colors"
          >
            <RotateCcw className="w-4 h-4 text-secondary-foreground" strokeWidth={1.5} />
          </button>
        </div>
      </div>
    </motion.div>
  );
}
