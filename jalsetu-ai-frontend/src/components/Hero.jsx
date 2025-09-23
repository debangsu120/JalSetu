import { motion } from "framer-motion";
import Plasma from "./Plasma";

export default function Hero() {
  return (
    <section className="relative min-h-[calc(100vh-80px)] overflow-hidden">
      {/* Plasma Background - covers entire hero */}
      <div className="absolute inset-0 -z-10">
        <div style={{ width: '100%', height: '100%', position: 'relative' }}>
          <Plasma 
            color="#06b6d4"
            speed={0.5}
            direction="forward"
            scale={1.0}
            opacity={0.7}
            mouseInteractive={false}
          />
        </div>
      </div>

      {/* Subtle vignette overlay to improve text contrast */}
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-br from-black/50 via-transparent to-black/40" />

      {/* Content */}
      <div className="relative z-10 flex flex-col items-center justify-center min-h-[calc(100vh-80px)] px-6 text-center">
        {/* Context Text */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="mb-8"
        >
          <p className="text-sm uppercase tracking-widest text-gray-300 font-mono">
            [ OUR AI-POWERED WATER KNOWLEDGE HUB ]
          </p>
        </motion.div>

        {/* Metallic 3D Title */}
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.2 }}
          className="text-6xl md:text-8xl lg:text-9xl font-black tracking-tight"
          style={{
            background:
              "linear-gradient(135deg, #e5e7eb 0%, #9ca3af 25%, #1f2937 50%, #111827 75%, #e5e7eb 100%)",
            WebkitBackgroundClip: "text",
            WebkitTextFillColor: "transparent",
            textShadow:
              "2px 6px 12px rgba(0,0,0,0.35), 0 0 20px rgba(59,130,246,0.20), 0 0 40px rgba(59,130,246,0.08)",
            filter: "drop-shadow(0 4px 8px rgba(0,0,0,0.3))",
            WebkitTextStroke: "1px rgba(255, 255, 255, 0.3)",
          }}
        >
          JALSETU AI
        </motion.h1>

        {/* Tagline */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.5 }}
          className="mt-10 max-w-2xl text-lg md:text-xl text-gray-200 leading-relaxed"
        >
          Bridging people with <span className="text-cyan-300">underground water knowledge</span> through
          intelligent conversations.
        </motion.p>

        {/* CTA */}
        <motion.a
          href="/chat"
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6, delay: 0.8 }}
          className="group relative mt-12 inline-flex items-center justify-center px-8 py-4 text-lg font-medium rounded-lg border border-white/20 bg-white/5 backdrop-blur-sm hover:bg-white/10 transition-all duration-300 hover:border-white/40"
        >
          <span className="relative z-10">TRY JALSETU AI</span>
          <span className="absolute inset-0 rounded-lg bg-gradient-to-r from-cyan-500/10 to-blue-500/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></span>
        </motion.a>
      </div>

      {/* Scroll Indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1, delay: 1.2 }}
        className="absolute bottom-8 left-8"
      >
        <div className="w-6 h-6 border-r-2 border-b-2 border-white/40 rotate-45 animate-bounce"></div>
      </motion.div>
    </section>
  );
}
