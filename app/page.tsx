"use client";

import { motion } from "framer-motion";
import CopyCA from "./components/CopyCA";
import { TOKEN_NAME, X_LINK, STEALTH_MODE } from "@/lib/config";

function StealthScreen() {
  return (
    <main className="relative min-h-screen bg-black overflow-hidden">
      {/* Optional: tiny "soon" in bottom-right, almost invisible */}
      <span className="absolute bottom-4 right-4 text-[10px] text-white/10 tracking-widest uppercase select-none">
        soon
      </span>
    </main>
  );
}

function LaunchScreen() {
  return (
    <main
      className="relative min-h-screen bg-cover bg-center bg-no-repeat overflow-hidden"
      style={{ backgroundImage: "url(/back.png)" }}
    >
      {/* Title — top center, white */}
      <motion.h1
        className="absolute top-6 left-1/2 -translate-x-1/2 sm:top-8 font-heading text-6xl sm:text-7xl md:text-8xl font-bold tracking-tighter text-white drop-shadow-lg"
        initial={{ opacity: 0, y: -16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7 }}
      >
        {TOKEN_NAME}
      </motion.h1>

      {/* Bottom-right cluster */}
      <motion.div
        className="absolute bottom-6 right-6 sm:bottom-8 sm:right-8 flex flex-col items-end gap-3 text-right"
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3, duration: 0.6 }}
      >
        <CopyCA />

        <a
          href={X_LINK}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 hover:bg-white/20 border border-white/20 hover:border-white/40 text-white text-sm font-medium transition-all duration-300"
        >
          <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24" aria-hidden="true">
            <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
          </svg>
          Twitter
        </a>

        <p className="text-xs text-white/50 max-w-[200px] leading-relaxed">
          购买 is a meme coin with no intrinsic value or expectation of financial return nfa dyor
        </p>
      </motion.div>
    </main>
  );
}

export default function Home() {
  if (STEALTH_MODE) {
    return <StealthScreen />;
  }

  return <LaunchScreen />;
}
