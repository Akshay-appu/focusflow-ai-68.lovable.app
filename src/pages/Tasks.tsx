import { useState } from "react";
import { motion } from "framer-motion";
import { Plus, Filter } from "lucide-react";
import { NeuroTaskCard } from "@/components/dashboard/NeuroTaskCard";
import { mockTasks, type Task } from "@/lib/mock-data";

const filters = ["All", "Deep Work", "Collaboration", "Documentation", "Design", "Planning"];

const TasksPage = () => {
  const [activeFilter, setActiveFilter] = useState("All");
  const filtered = activeFilter === "All" 
    ? mockTasks 
    : mockTasks.filter((t) => t.category === activeFilter);

  return (
    <div className="p-6 md:p-8 max-w-[900px] mx-auto space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-3xl font-display text-foreground">Tasks</h1>
        <button className="flex items-center gap-2 px-4 py-2 rounded-lg bg-primary text-primary-foreground text-sm font-medium hover:bg-primary/90 transition-colors">
          <Plus className="w-4 h-4" strokeWidth={1.5} />
          New Task
        </button>
      </div>

      {/* Filters */}
      <div className="flex gap-2 flex-wrap">
        {filters.map((f) => (
          <button
            key={f}
            onClick={() => setActiveFilter(f)}
            className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-all ${
              activeFilter === f
                ? "bg-primary text-primary-foreground"
                : "bg-secondary text-secondary-foreground hover:bg-secondary/80"
            }`}
          >
            {f}
          </button>
        ))}
      </div>

      <div className="space-y-2">
        {filtered.map((task, i) => (
          <NeuroTaskCard key={task.id} task={task} index={i} />
        ))}
        {filtered.length === 0 && (
          <p className="text-sm text-muted-foreground text-center py-8">No tasks in this category.</p>
        )}
      </div>
    </div>
  );
};

export default TasksPage;
