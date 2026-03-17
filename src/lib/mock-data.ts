export interface Task {
  id: string;
  title: string;
  description: string;
  priority: "high" | "medium" | "low";
  status: "todo" | "in_progress" | "done";
  estimatedMinutes: number;
  completionLikelihood: number;
  category: string;
  dueDate?: string;
}

export interface MoodEntry {
  timestamp: string;
  energy: number;
  mood: "great" | "good" | "okay" | "low" | "bad";
}

export interface FocusSession {
  id: string;
  taskId: string;
  startTime: string;
  duration: number;
  completed: boolean;
}

export const mockTasks: Task[] = [
  {
    id: "1",
    title: "Finish ML model training pipeline",
    description: "Complete the data preprocessing and model evaluation steps",
    priority: "high",
    status: "in_progress",
    estimatedMinutes: 90,
    completionLikelihood: 0.82,
    category: "Deep Work",
  },
  {
    id: "2",
    title: "Review team pull requests",
    description: "Review 3 pending PRs on the frontend repo",
    priority: "medium",
    status: "todo",
    estimatedMinutes: 45,
    completionLikelihood: 0.95,
    category: "Collaboration",
  },
  {
    id: "3",
    title: "Write project documentation",
    description: "Document API endpoints and architecture decisions",
    priority: "medium",
    status: "todo",
    estimatedMinutes: 60,
    completionLikelihood: 0.73,
    category: "Documentation",
  },
  {
    id: "4",
    title: "Design system audit",
    description: "Review component library for consistency",
    priority: "low",
    status: "todo",
    estimatedMinutes: 30,
    completionLikelihood: 0.88,
    category: "Design",
  },
  {
    id: "5",
    title: "Prepare sprint retrospective",
    description: "Gather metrics and prepare talking points",
    priority: "high",
    status: "todo",
    estimatedMinutes: 25,
    completionLikelihood: 0.91,
    category: "Planning",
  },
];

export const mockWeeklyData = [
  { day: "Mon", focus: 4.2, tasks: 6, score: 78 },
  { day: "Tue", focus: 5.1, tasks: 8, score: 85 },
  { day: "Wed", focus: 3.8, tasks: 5, score: 72 },
  { day: "Thu", focus: 6.0, tasks: 9, score: 92 },
  { day: "Fri", focus: 4.5, tasks: 7, score: 80 },
  { day: "Sat", focus: 2.0, tasks: 3, score: 65 },
  { day: "Sun", focus: 1.5, tasks: 2, score: 55 },
];

export const mockMoodLog: MoodEntry[] = [
  { timestamp: "2026-03-17T08:00:00", energy: 8, mood: "great" },
  { timestamp: "2026-03-16T08:30:00", energy: 6, mood: "good" },
  { timestamp: "2026-03-15T09:00:00", energy: 5, mood: "okay" },
  { timestamp: "2026-03-14T08:15:00", energy: 7, mood: "good" },
  { timestamp: "2026-03-13T07:45:00", energy: 4, mood: "low" },
];

export const streakData = {
  currentStreak: 12,
  longestStreak: 28,
  totalFocusHours: 142,
  tasksCompleted: 234,
  level: 7,
  xp: 2840,
  xpToNext: 3500,
  badges: [
    { name: "Early Bird", icon: "🌅", earned: true },
    { name: "Flow Master", icon: "🧘", earned: true },
    { name: "Streak King", icon: "🔥", earned: true },
    { name: "Deep Thinker", icon: "🧠", earned: false },
    { name: "Night Owl", icon: "🦉", earned: false },
  ],
};
