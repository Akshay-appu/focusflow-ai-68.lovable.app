import { motion } from "framer-motion";
import { Clock, TrendingUp, Circle, CheckCircle2, ArrowRight } from "lucide-react";
import type { Task } from "@/lib/mock-data";

interface Props {
  task: Task;
  index: number;
}

const priorityStyles: Record<string, string> = {
  high: "neuro-card-energy",
  medium: "neuro-card-focus",
  low: "",
};

export function NeuroTaskCard({ task, index }: Props) {
  const likelihood = Math.round(task.completionLikelihood * 100);

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.05, ease: [0.2, 0.8, 0.2, 1] }}
      whileHover={{ scale: 1.01 }}
      className={`neuro-card p-4 cursor-pointer group ${priorityStyles[task.priority]}`}
    >
      <div className="flex items-start gap-3">
        <button className="mt-0.5 text-muted-foreground hover:text-primary transition-colors">
          {task.status === "done" ? (
            <CheckCircle2 className="w-5 h-5 text-recovery" strokeWidth={1.5} />
          ) : (
            <Circle className="w-5 h-5" strokeWidth={1.5} />
          )}
        </button>
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2">
            <h3 className="text-sm font-medium text-foreground truncate">{task.title}</h3>
            <ArrowRight className="w-3.5 h-3.5 text-muted-foreground opacity-0 group-hover:opacity-100 transition-opacity flex-shrink-0" strokeWidth={1.5} />
          </div>
          <p className="text-xs text-muted-foreground mt-0.5 truncate">{task.description}</p>
          <div className="flex items-center gap-3 mt-2">
            <span className="inline-flex items-center gap-1 text-[10px] text-muted-foreground">
              <Clock className="w-3 h-3" strokeWidth={1.5} />
              {task.estimatedMinutes}m
            </span>
            <span className="inline-flex items-center gap-1 text-[10px] text-muted-foreground">
              <TrendingUp className="w-3 h-3" strokeWidth={1.5} />
              {likelihood}% likely
            </span>
            <span className={`text-[10px] px-1.5 py-0.5 rounded font-medium ${
              task.priority === "high" ? "bg-energy/10 text-energy" :
              task.priority === "medium" ? "bg-focus/10 text-focus" :
              "bg-muted text-muted-foreground"
            }`}>
              {task.category}
            </span>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
