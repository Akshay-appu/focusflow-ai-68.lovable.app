import { motion } from "framer-motion";
import { User, Bell, Palette, Shield, LogOut } from "lucide-react";

const SettingsPage = () => {
  return (
    <div className="p-6 md:p-8 max-w-[700px] mx-auto space-y-6">
      <h1 className="text-3xl font-display text-foreground">Settings</h1>

      {/* Profile */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        className="neuro-card p-5 space-y-4"
      >
        <div className="flex items-center gap-2 text-sm font-medium text-foreground">
          <User className="w-4 h-4" strokeWidth={1.5} />
          Profile
        </div>
        <div className="flex items-center gap-4">
          <div className="w-14 h-14 rounded-full bg-primary/10 flex items-center justify-center">
            <span className="text-xl font-display text-primary">A</span>
          </div>
          <div>
            <p className="text-sm font-medium text-foreground">Alex Johnson</p>
            <p className="text-xs text-muted-foreground">alex@neuroplan.ai</p>
          </div>
        </div>
        <div className="space-y-3">
          <div>
            <label className="text-xs text-muted-foreground">Display Name</label>
            <input
              defaultValue="Alex Johnson"
              className="w-full mt-1 bg-secondary border border-border rounded-lg px-3 py-2 text-sm text-foreground focus:outline-none focus:ring-1 focus:ring-primary"
            />
          </div>
          <div>
            <label className="text-xs text-muted-foreground">Email</label>
            <input
              defaultValue="alex@neuroplan.ai"
              className="w-full mt-1 bg-secondary border border-border rounded-lg px-3 py-2 text-sm text-foreground focus:outline-none focus:ring-1 focus:ring-primary"
            />
          </div>
        </div>
      </motion.div>

      {/* Notifications */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="neuro-card p-5 space-y-3"
      >
        <div className="flex items-center gap-2 text-sm font-medium text-foreground">
          <Bell className="w-4 h-4" strokeWidth={1.5} />
          Notifications
        </div>
        {["Focus reminders", "Streak alerts", "AI suggestions", "Weekly summary"].map((item) => (
          <div key={item} className="flex items-center justify-between py-1">
            <span className="text-sm text-secondary-foreground">{item}</span>
            <div className="w-9 h-5 rounded-full bg-primary/30 relative cursor-pointer">
              <div className="w-4 h-4 rounded-full bg-primary absolute top-0.5 right-0.5" />
            </div>
          </div>
        ))}
      </motion.div>

      <button className="sidebar-item text-destructive w-full justify-center hover:bg-destructive/10">
        <LogOut className="w-4 h-4" strokeWidth={1.5} />
        Sign out
      </button>
    </div>
  );
};

export default SettingsPage;
