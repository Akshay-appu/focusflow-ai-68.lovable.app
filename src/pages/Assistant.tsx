import { useState, useRef, useEffect } from "react";
import { motion } from "framer-motion";
import { Send, Bot, User } from "lucide-react";

interface Message {
  role: "user" | "assistant";
  content: string;
}

const initialMessages: Message[] = [
  {
    role: "assistant",
    content: "Hi! I'm your NeuroPlan AI assistant. I can help you prioritize tasks, suggest study strategies, and optimize your productivity schedule. What would you like to work on?",
  },
];

const aiResponses = [
  "Based on your energy patterns, I'd recommend tackling your ML pipeline task now — your focus tends to peak between 9-11 AM. Should I block this time off?",
  "Your completion data shows you're 34% more productive on documentation tasks after a short break. Consider a 5-minute walk first.",
  "I notice you've been maintaining a strong streak. To keep momentum, I suggest limiting today's deep work to 3 sessions instead of 4 — recovery matters.",
  "Looking at your mood logs, your best work happens on days when you start with medium-difficulty tasks. Want me to reorder today's schedule?",
];

const AssistantPage = () => {
  const [messages, setMessages] = useState<Message[]>(initialMessages);
  const [input, setInput] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const bottomRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  const send = () => {
    if (!input.trim()) return;
    const userMsg: Message = { role: "user", content: input };
    setMessages((prev) => [...prev, userMsg]);
    setInput("");
    setIsTyping(true);

    setTimeout(() => {
      const response = aiResponses[Math.floor(Math.random() * aiResponses.length)];
      setMessages((prev) => [...prev, { role: "assistant", content: response }]);
      setIsTyping(false);
    }, 1200);
  };

  return (
    <div className="flex flex-col h-screen">
      <div className="p-6 border-b border-border">
        <h1 className="text-2xl font-display text-foreground">AI Assistant</h1>
        <p className="text-xs text-muted-foreground">Powered by NeuroPlan adaptive intelligence</p>
      </div>

      <div className="flex-1 overflow-y-auto p-6 space-y-4">
        {messages.map((msg, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 5 }}
            animate={{ opacity: 1, y: 0 }}
            className={`flex gap-3 ${msg.role === "user" ? "justify-end" : ""}`}
          >
            {msg.role === "assistant" && (
              <div className="w-7 h-7 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0">
                <Bot className="w-4 h-4 text-primary" strokeWidth={1.5} />
              </div>
            )}
            <div className={`max-w-[70%] px-4 py-2.5 rounded-2xl text-sm ${
              msg.role === "user"
                ? "bg-primary text-primary-foreground rounded-br-md"
                : "neuro-card rounded-bl-md"
            }`}>
              {msg.content}
            </div>
            {msg.role === "user" && (
              <div className="w-7 h-7 rounded-lg bg-secondary flex items-center justify-center flex-shrink-0">
                <User className="w-4 h-4 text-secondary-foreground" strokeWidth={1.5} />
              </div>
            )}
          </motion.div>
        ))}
        {isTyping && (
          <div className="flex items-center gap-3">
            <div className="w-7 h-7 rounded-lg bg-primary/10 flex items-center justify-center">
              <Bot className="w-4 h-4 text-primary" strokeWidth={1.5} />
            </div>
            <div className="neuro-card px-4 py-3 rounded-2xl rounded-bl-md">
              <div className="flex gap-1">
                <span className="w-1.5 h-1.5 bg-muted-foreground rounded-full animate-pulse-glow" />
                <span className="w-1.5 h-1.5 bg-muted-foreground rounded-full animate-pulse-glow" style={{ animationDelay: "0.2s" }} />
                <span className="w-1.5 h-1.5 bg-muted-foreground rounded-full animate-pulse-glow" style={{ animationDelay: "0.4s" }} />
              </div>
            </div>
          </div>
        )}
        <div ref={bottomRef} />
      </div>

      <div className="p-4 border-t border-border">
        <div className="flex gap-2 max-w-[800px] mx-auto">
          <input
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && send()}
            placeholder="Ask about your schedule, productivity tips, or task prioritization..."
            className="flex-1 bg-secondary border border-border rounded-xl px-4 py-2.5 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-1 focus:ring-primary"
          />
          <button
            onClick={send}
            className="w-10 h-10 rounded-xl bg-primary flex items-center justify-center hover:bg-primary/90 transition-colors"
          >
            <Send className="w-4 h-4 text-primary-foreground" strokeWidth={1.5} />
          </button>
        </div>
      </div>
    </div>
  );
};

export default AssistantPage;
