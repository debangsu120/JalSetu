// src/pages/Home.jsx
import { Link } from "react-router-dom";
import { motion, useReducedMotion } from "framer-motion";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import Plasma from "../components/Plasma";

function Home() {
  const prefersReducedMotion = useReducedMotion();
  const navigate = useNavigate();
  const [query, setQuery] = useState("");
  const suggestions = [
    "Groundwater levels in Maharashtra",
    "How do aquifers recharge?",
    "Rainwater harvesting tips",
    "Borewell vs open well pros/cons",
    "Water conservation methods",
    "Groundwater pollution sources",
    "Well drilling techniques",
    "Water quality testing",
    "Aquifer mapping",
    "Sustainable water management"
  ];

  const handleSubmit = async (e) => {
    e.preventDefault();
    const trimmed = query.trim();
    if (!trimmed) return;
    try {
      // Fire assistant query (non-blocking for now); Chat page still opens as before
      fetch("http://localhost:5000/api/assistant/query", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ query: trimmed }),
      }).catch(() => {});
    } catch (_) {}
    navigate(`/chat?q=${encodeURIComponent(trimmed)}`);
  };

  return (
    <div className="relative min-h-[calc(100vh-80px)] overflow-hidden">
      {/* Plasma Background covering hero */}
      <div className="absolute inset-0 -z-20">
        <div style={{ width: "100%", height: "100%", position: "relative" }}>
          <Plasma 
            color="#ff6b35"
            speed={0.6}
            direction="forward"
            scale={1.1}
            opacity={0.8}
            mouseInteractive={true}
          />
        </div>
      </div>

      {/* Dark Overlay for readability */}
      <div className="absolute inset-0 bg-black/50 -z-10"></div>

      {/* Main Content */}
      <div className="relative z-10 flex flex-col items-center justify-center min-h-[calc(100vh-80px)] px-6 text-center">
        {/* Tagline */}
        <motion.p
          initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
          animate={prefersReducedMotion ? {} : { opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: "easeOut" }}
          className="mb-4 text-sm md:text-base uppercase tracking-[0.2em] text-gray-300 font-mono"
        >
          [ OUR AI-POWERED WATER KNOWLEDGE HUB ]
        </motion.p>

        {/* Hero Title */}
        <motion.h1
          initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
          animate={prefersReducedMotion ? {} : { opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="text-6xl md:text-8xl lg:text-9xl font-black tracking-tight mb-8"
          style={{
            background:
              "linear-gradient(135deg, #e5e7eb 0%, #9ca3af 25%, #1f2937 50%, #111827 75%, #e5e7eb 100%)",
            WebkitBackgroundClip: "text",
            WebkitTextFillColor: "transparent",
            textShadow:
              "0 0 22px rgba(59, 130, 246, 0.22), 0 0 40px rgba(59, 130, 246, 0.08)",
            filter: "drop-shadow(0 3px 6px rgba(0,0,0,0.28))",
          }}
        >
          JALSETU AI
        </motion.h1>

        {/* Search Box */}
        <motion.form
          onSubmit={handleSubmit}
          initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
          animate={prefersReducedMotion ? {} : { opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: "easeOut", delay: 0.1 }}
          className="mt-6 w-full max-w-3xl"
        >
          <div className="flex items-center rounded-2xl bg-[#1a1a1a]/80 border border-white/10 shadow-[0_0_0_1px_rgba(255,255,255,0.03)] backdrop-blur-sm">
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Ask anything about water, aquifers, or sustainability..."
              className="flex-1 bg-transparent text-gray-200 placeholder-gray-400 px-5 py-5 md:py-6 focus:outline-none"
            />
            <button
              type="submit"
              className="m-2 inline-flex items-center gap-2 rounded-2xl bg-gradient-to-r from-cyan-500 to-blue-600 px-6 py-3 text-white text-sm md:text-base font-medium hover:from-cyan-400 hover:to-blue-500 transition"
            >
              <span>Get Started</span>
              <ArrowRight size={18} />
            </button>
          </div>
        </motion.form>

        {/* Suggestions Ticker */}
        <div className="mt-6 w-full max-w-3xl overflow-hidden">
          <div
            className="flex gap-3 whitespace-nowrap text-xs md:text-sm text-gray-300"
            style={{
              animation: prefersReducedMotion
                ? "none"
                : "ticker 18s linear infinite",
            }}
          >
            {[...suggestions, ...suggestions].map((s, i) => (
              <span
                key={i}
                onClick={() => setQuery(s)}
                className="rounded-full border border-white/10 bg-black/30 backdrop-blur-sm px-4 py-1 cursor-pointer hover:bg-white/10 transition-colors duration-200"
              >
                {s}
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* Inline keyframes for ticker */}
      {!prefersReducedMotion && (
        <style>{`
          @keyframes ticker {
            0% { transform: translateX(0); }
            100% { transform: translateX(-50%); }
          }
        `}</style>
      )}
    </div>
  );
}

export default Home;
