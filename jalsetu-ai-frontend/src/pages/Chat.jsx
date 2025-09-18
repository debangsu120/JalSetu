// src/pages/Chat.jsx
import { useState, useEffect } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { Send, Bot, User } from "lucide-react";

function Chat() {
  const [messages, setMessages] = useState([
    { role: "assistant", content: "Namaste! I'm JalSetu AI, your groundwater intelligence assistant. Ask me anything about water management, aquifers, or sustainable water practices." },
  ]);
  const [input, setInput] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const prefersReducedMotion = useReducedMotion();

  // Seed incoming query from Home
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const q = params.get("q");
    if (q && q.trim()) {
      setMessages((prev) => [...prev, { role: "user", content: q.trim() }]);
    }
  }, []);

  useEffect(() => {
    if (prefersReducedMotion) return;

    const initUnicorn = () => {
      if (!window.UnicornStudio) {
        window.UnicornStudio = { isInitialized: false };
      }
      if (!window.UnicornStudio.isInitialized) {
        const script = document.createElement("script");
        script.src = "https://cdn.jsdelivr.net/gh/hiunicornstudio/unicornstudio.js@v1.4.30/dist/unicornStudio.umd.js";
        script.defer = true;
        script.onload = () => {
          if (!window.UnicornStudio.isInitialized && window.UnicornStudio && window.UnicornStudio.init) {
            window.UnicornStudio.init();
            window.UnicornStudio.isInitialized = true;
            // Hide watermark/badge if present
            const style = document.createElement('style');
            style.innerHTML = `[data-us-project] a, [data-us-project] .us-watermark, [data-us-project] .unicornstudio-badge { display: none !important; }`;
            document.head.appendChild(style);
          }
        };
        (document.head || document.body).appendChild(script);
      }
    };

    const ric = window.requestIdleCallback || ((cb) => setTimeout(cb, 150));
    const cancelRic = window.cancelIdleCallback || clearTimeout;
    const id = ric(initUnicorn, { timeout: 2000 });
    return () => cancelRic && cancelRic(id);
  }, [prefersReducedMotion]);

  const handleSend = async () => {
    const trimmed = input.trim();
    if (!trimmed || isLoading) return;
    
    const next = [...messages, { role: "user", content: trimmed }];
    setMessages(next);
    setInput("");
    setIsLoading(true);

    try {
      const res = await fetch("http://localhost:5000/api/assistant/query", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ query: trimmed }),
      });
      const data = await res.json().catch(() => null);
      if (res.ok && data) {
        const text = data?.answer?.text || "I could not generate a response.";
        const related = data?.related || [];
        const relatedBlock = related.length
          ? `\n\nRelated groundwater data (sample):\n` +
            related
              .slice(0, 5)
              .map((r) => `• ${r.state} / ${r.district}: ${r.level_m} m (updated ${r.updated_at})`)
              .join("\n")
          : "";
        setMessages((prev) => [
          ...prev,
          { role: "assistant", content: text + relatedBlock },
        ]);
      } else {
        setMessages((prev) => [
          ...prev,
          { role: "assistant", content: "Sorry, something went wrong contacting the AI service." },
        ]);
      }
    } catch (e) {
      setMessages((prev) => [
        ...prev,
        { role: "assistant", content: "Network error. Please try again." },
      ]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="relative min-h-[calc(100vh-80px)] bg-[#0a0a0a] overflow-hidden">
      {/* Atmospheric Background */}
      <div className="absolute inset-0 bg-gradient-to-br from-[#0a0a0a] via-[#0f0f0f] to-[#0a0a0a]"></div>
      <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-b from-transparent via-cyan-500/5 to-transparent"></div>
      
      {/* UnicornStudio Background (scaled down, no pointer events) */}
      {!prefersReducedMotion && (
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
          <div
            data-us-project="2vttwg8KaBLqVmZFmvYr"
            style={{ width: "720px", height: "720px", maxWidth: "90vw", maxHeight: "90vh" }}
          />
        </div>
      )}
      
      {/* Light Streaks (lighter opacity) */}
      <div className="absolute top-0 left-1/3 w-px h-full bg-gradient-to-b from-transparent via-cyan-400/5 to-transparent"></div>
      <div className="absolute top-0 right-1/3 w-px h-full bg-gradient-to-b from-transparent via-blue-400/5 to-transparent"></div>

      <div className="relative z-10 flex flex-col items-center justify-center w-full h-[calc(100vh-80px)] px-4 py-6">
        {/* Glass chat container (reduced blur/shadow) */}
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
          animate={prefersReducedMotion ? {} : { opacity: 1, y: 0 }}
          transition={{ duration: 0.35, ease: "easeOut" }}
          className="w-full max-w-4xl h-full bg-white/5 backdrop-blur-md border border-white/10 rounded-2xl shadow-lg flex flex-col overflow-hidden"
        >
          {/* Header */}
          <div className="px-5 py-3 border-b border-white/10 bg-black/20">
            <div className="flex items-center gap-3">
              <div className="w-7 h-7 rounded-full bg-gradient-to-r from-cyan-500 to-blue-600 flex items-center justify-center">
                <Bot size={14} className="text-white" />
              </div>
              <div>
                <h2 className="text-base font-semibold text-white">JalSetu AI</h2>
                <p className="text-xs text-gray-400">Groundwater Intelligence Assistant</p>
              </div>
            </div>
          </div>

          {/* Messages */}
          <div className="flex-1 overflow-y-auto p-4 space-y-4">
            {messages.map((msg, i) => (
              <motion.div
                key={i}
                initial={prefersReducedMotion ? false : { opacity: 0, y: 6 }}
                animate={prefersReducedMotion ? {} : { opacity: 1, y: 0 }}
                transition={{ duration: 0.25, ease: "easeOut" }}
                className={`flex gap-3 ${
                  msg.role === "user" ? "justify-end" : "justify-start"
                }`}
              >
                {msg.role === "assistant" && (
                  <div className="w-7 h-7 rounded-full bg-gradient-to-r from-cyan-500 to-blue-600 flex items-center justify-center flex-shrink-0">
                    <Bot size={14} className="text-white" />
                  </div>
                )}
                
                <div
                  className={`max-w-[75%] px-3.5 py-2.5 rounded-2xl ${
                    msg.role === "user"
                      ? "bg-gradient-to-r from-cyan-500 to-blue-600 text-white"
                      : "bg-white/10 border border-white/15 text-gray-200 backdrop-blur-sm"
                  }`}
                >
                  <p className="text-sm leading-relaxed">{msg.content}</p>
                </div>

                {msg.role === "user" && (
                  <div className="w-7 h-7 rounded-full bg-gradient-to-r from-gray-600 to-gray-700 flex items-center justify-center flex-shrink-0">
                    <User size={14} className="text-white" />
                  </div>
                )}
              </motion.div>
            ))}
            
            {/* Loading indicator */}
            {isLoading && (
              <motion.div
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                className="flex gap-3 justify-start"
              >
                <div className="w-7 h-7 rounded-full bg-gradient-to-r from-cyan-500 to-blue-600 flex items-center justify-center flex-shrink-0">
                  <Bot size={14} className="text-white" />
                </div>
                <div className="bg-white/10 border border-white/15 text-gray-200 backdrop-blur-sm px-3.5 py-2.5 rounded-2xl">
                  <div className="flex items-center gap-2">
                    <div className="flex space-x-1">
                      <div className="w-2 h-2 bg-cyan-400 rounded-full animate-bounce"></div>
                      <div className="w-2 h-2 bg-cyan-400 rounded-full animate-bounce" style={{ animationDelay: '0.1s' }}></div>
                      <div className="w-2 h-2 bg-cyan-400 rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></div>
                    </div>
                    <span className="text-sm text-gray-400">Thinking...</span>
                  </div>
                </div>
              </motion.div>
            )}
          </div>

          {/* Input Box */}
          <div className="p-5 border-top border-white/10 bg-black/30">
            <div className="flex items-center gap-3">
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={(e) => e.key === "Enter" && handleSend()}
                placeholder="Ask about groundwater, aquifers, or water management..."
                className="flex-1 px-4 py-3 rounded-xl bg-white/10 border border-white/20 focus:outline-none focus:border-cyan-400/40 text-white placeholder-gray-400 backdrop-blur-sm"
              />
              <button
                onClick={handleSend}
                disabled={isLoading || !input.trim()}
                className="p-3 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 transition-colors duration-200 shadow disabled:opacity-50 disabled:cursor-not-allowed"
              >
                <Send size={18} className="text-white" />
              </button>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
}

export default Chat;
