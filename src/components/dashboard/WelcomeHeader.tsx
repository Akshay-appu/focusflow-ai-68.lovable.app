import { motion } from "framer-motion";
import { Sparkles } from "lucide-react";

export function WelcomeHeader() {
  const hour = new Date().getHours();
  const greeting = hour < 12 ? "Good morning" : hour < 18 ? "Good afternoon" : "Good evening";

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, ease: [0.2, 0.8, 0.2, 1] }}
      className="flex items-start justify-between"
    >
      <div>
        <h1 className="text-3xl md:text-4xl font-display text-foreground">
          {greeting}, Alex
        </h1>
        <p className="mt-1 text-muted-foreground text-sm">
          You're 22% more likely to finish deep work tasks in the next 2 hours.
        </p>
      </div>
      <div className="neuro-card neuro-card-focus px-3 py-2 flex items-center gap-2">
        <Sparkles className="w-4 h-4 text-primary" strokeWidth={1.5} />
        <span className="text-xs font-medium text-primary">AI Active</span>
      </div>
    </motion.div>
  );
}
