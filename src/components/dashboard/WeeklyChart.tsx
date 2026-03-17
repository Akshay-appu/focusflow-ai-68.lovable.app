import { AreaChart, Area, XAxis, YAxis, Tooltip, ResponsiveContainer } from "recharts";
import { mockWeeklyData } from "@/lib/mock-data";
import { motion } from "framer-motion";

export function WeeklyChart() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.3 }}
      className="neuro-card p-5"
    >
      <h3 className="text-sm font-medium text-foreground mb-4">Weekly Focus Hours</h3>
      <div className="h-[180px]">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={mockWeeklyData}>
            <defs>
              <linearGradient id="focusGradient" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="hsl(245, 58%, 55%)" stopOpacity={0.3} />
                <stop offset="95%" stopColor="hsl(245, 58%, 55%)" stopOpacity={0} />
              </linearGradient>
            </defs>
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
            <Area
              type="monotone"
              dataKey="focus"
              stroke="hsl(245, 58%, 55%)"
              strokeWidth={2}
              fill="url(#focusGradient)"
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </motion.div>
  );
}
