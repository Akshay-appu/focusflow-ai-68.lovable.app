import { WelcomeHeader } from "@/components/dashboard/WelcomeHeader";
import { EnergyCheckin } from "@/components/dashboard/EnergyCheckin";
import { NeuroTaskCard } from "@/components/dashboard/NeuroTaskCard";
import { ProductivityRing } from "@/components/dashboard/ProductivityRing";
import { WeeklyChart } from "@/components/dashboard/WeeklyChart";
import { PomodoroWidget } from "@/components/dashboard/PomodoroWidget";
import { StreakWidget } from "@/components/dashboard/StreakWidget";
import { mockTasks } from "@/lib/mock-data";
import { motion } from "framer-motion";

const Index = () => {
  const activeTasks = mockTasks.filter((t) => t.status !== "done");

  return (
    <div className="p-6 md:p-8 max-w-[1200px] mx-auto space-y-8">
      <WelcomeHeader />

      {/* L1 Focus Zone */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
        <div className="lg:col-span-2 space-y-5">
          <EnergyCheckin />

          {/* Productivity Rings */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.15 }}
            className="neuro-card p-5"
          >
            <h3 className="text-sm font-medium text-foreground mb-4">Today's Vitals</h3>
            <div className="flex justify-around">
              <ProductivityRing score={82} label="Productivity" color="hsl(245, 58%, 55%)" />
              <ProductivityRing score={68} label="Focus" color="hsl(174, 60%, 50%)" />
              <ProductivityRing score={91} label="Completion" color="hsl(38, 92%, 60%)" />
            </div>
          </motion.div>
        </div>

        <div className="space-y-5">
          <PomodoroWidget />
          <StreakWidget />
        </div>
      </div>

      {/* L2 Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
        {/* AI-Ranked Tasks */}
        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <h2 className="font-display text-xl text-foreground">AI-Ranked Tasks</h2>
            <span className="text-xs text-muted-foreground">{activeTasks.length} active</span>
          </div>
          <div className="space-y-2">
            {activeTasks.map((task, i) => (
              <NeuroTaskCard key={task.id} task={task} index={i} />
            ))}
          </div>
        </div>

        {/* Weekly Chart */}
        <div className="space-y-3">
          <h2 className="font-display text-xl text-foreground">Analytics</h2>
          <WeeklyChart />
        </div>
      </div>
    </div>
  );
};

export default Index;
