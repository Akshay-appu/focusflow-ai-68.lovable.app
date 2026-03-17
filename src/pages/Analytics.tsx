import { WeeklyChart } from "@/components/dashboard/WeeklyChart";
import { ProductivityRing } from "@/components/dashboard/ProductivityRing";
import { mockWeeklyData } from "@/lib/mock-data";
import { motion } from "framer-motion";
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer } from "recharts";

const AnalyticsPage = () => {
  return (
    <div className="p-6 md:p-8 max-w-[1000px] mx-auto space-y-6">
      <h1 className="text-3xl font-display text-foreground">Analytics</h1>

      {/* Summary rings */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        className="neuro-card p-6"
      >
        <h3 className="text-sm font-medium text-foreground mb-5">This Week Overview</h3>
        <div className="flex justify-around">
          <ProductivityRing score={82} label="Avg Productivity" color="hsl(245, 58%, 55%)" size={110} />
          <ProductivityRing score={27} label="Focus Hours" color="hsl(174, 60%, 50%)" size={110} />
          <ProductivityRing score={40} label="Tasks Done" color="hsl(38, 92%, 60%)" size={110} />
        </div>
      </motion.div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
        <WeeklyChart />

        {/* Tasks completed bar chart */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="neuro-card p-5"
        >
          <h3 className="text-sm font-medium text-foreground mb-4">Tasks Completed</h3>
          <div className="h-[180px]">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={mockWeeklyData}>
                <XAxis
                  dataKey="day"
                  axisLine={false}
                  tickLine={false}
                  tick={{ fontSize: 11, fill: "hsl(240, 5%, 55%)" }}
                />
                <YAxis hide />
                <Tooltip
                  contentStyle={{
                    background: "hsl(240, 5%, 12%)",
                    border: "1px solid hsl(240, 4%, 18%)",
                    borderRadius: "8px",
                    fontSize: "12px",
                    color: "hsl(240, 5%, 96%)",
                  }}
                />
                <Bar dataKey="tasks" fill="hsl(38, 92%, 60%)" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </motion.div>
      </div>

      {/* Productivity score trend */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
        className="neuro-card p-5"
      >
        <h3 className="text-sm font-medium text-foreground mb-4">Productivity Score Trend</h3>
        <div className="h-[180px]">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={mockWeeklyData}>
              <XAxis
                dataKey="day"
                axisLine={false}
                tickLine={false}
                tick={{ fontSize: 11, fill: "hsl(240, 5%, 55%)" }}
              />
              <YAxis hide domain={[0, 100]} />
              <Tooltip
                contentStyle={{
                  background: "hsl(240, 5%, 12%)",
                  border: "1px solid hsl(240, 4%, 18%)",
                  borderRadius: "8px",
                  fontSize: "12px",
                  color: "hsl(240, 5%, 96%)",
                }}
              />
              <Bar dataKey="score" fill="hsl(245, 58%, 55%)" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </motion.div>
    </div>
  );
};

export default AnalyticsPage;
