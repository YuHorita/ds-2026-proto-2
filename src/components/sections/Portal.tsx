"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useState, useEffect } from "react";

export default function Portal() {
  const [showIntro, setShowIntro] = useState(true);
  const [isReturning, setIsReturning] = useState(false);

  useEffect(() => {
    const visited = sessionStorage.getItem("ds2026-visited");
    if (visited) {
      setIsReturning(true);
      setShowIntro(false);
    } else {
      sessionStorage.setItem("ds2026-visited", "1");
      const timer = setTimeout(() => setShowIntro(false), 3000);
      return () => clearTimeout(timer);
    }
  }, []);

  return (
    <section
      id="portal"
      className="relative z-10 flex flex-col min-h-screen overflow-hidden"
    >
      {/* === Intro overlay === */}
      <AnimatePresence>
        {showIntro && !isReturning && (
          <motion.div
            key="intro"
            className="fixed inset-0 z-50 flex items-center justify-center bg-[var(--midnight-void)]"
            exit={{ opacity: 0 }}
            transition={{ duration: 0.6 }}
          >
            <div className="relative flex flex-col items-center">
              <motion.p
                initial={{ opacity: 0, letterSpacing: "0.5em" }}
                animate={{ opacity: 1, letterSpacing: "0.3em" }}
                transition={{ duration: 1.2, ease: "easeOut" }}
                className="font-[family-name:var(--font-montserrat)] font-extrabold text-[var(--text-primary)] text-3xl md:text-5xl tracking-[0.3em]"
              >
                DESIGNSHIP
              </motion.p>

              <motion.div
                initial={{ scaleX: 0 }}
                animate={{ scaleX: 1 }}
                transition={{ delay: 0.8, duration: 0.8, ease: "easeInOut" }}
                className="w-full h-px bg-gradient-to-r from-transparent via-[var(--accent-primary)] to-transparent mt-6 origin-center"
              />

              <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 0.6 }}
                transition={{ delay: 1.6, duration: 0.8 }}
                className="font-[family-name:var(--font-space-mono)] text-[var(--text-secondary)] text-xs tracking-[0.3em] mt-4"
              >
                2026.11.14–15
              </motion.p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* === Main Hero === */}
      <div className="flex-1 flex flex-col justify-between px-6 md:px-12 lg:px-20 pt-24 pb-12">
        {/* Top meta row */}
        <motion.div
          initial={isReturning ? { opacity: 1 } : { opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: isReturning ? 0.2 : 2.8, duration: 0.8 }}
          className="flex items-center justify-between"
        >
          <div className="flex items-center gap-4">
            <span className="font-[family-name:var(--font-space-mono)] text-[var(--text-secondary)] text-[11px] tracking-[0.2em]">
              [01]
            </span>
            <div className="w-8 h-px bg-[var(--line-active)]" />
            <span className="font-[family-name:var(--font-montserrat)] text-[var(--text-secondary)] text-[10px] tracking-[0.25em] uppercase">
              Portal
            </span>
          </div>
          <span className="font-[family-name:var(--font-space-mono)] text-[var(--text-secondary)] text-[11px] tracking-[0.15em] hidden md:block">
            Shibuya, Tokyo
          </span>
        </motion.div>

        {/* Central typography block */}
        <motion.div
          initial={isReturning ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{
            delay: isReturning ? 0 : 2.6,
            duration: isReturning ? 0.3 : 1,
            ease: "easeOut",
          }}
          className="flex-1 flex flex-col justify-center -mt-8"
        >
          {/* "DESIGNSHIP" as the architectural headline */}
          <h1 className="font-[family-name:var(--font-montserrat)] font-extrabold leading-[0.85] tracking-[-0.03em]" style={{ fontSize: "var(--text-display)" }}>
            <span className="block text-[var(--text-primary)]">DESIGN</span>
            <span className="block bg-clip-text text-transparent" style={{ backgroundImage: "var(--accent-gradient)" }}>
              SHIP
            </span>
          </h1>

          {/* Subline */}
          <div className="mt-8 md:mt-10 flex flex-col md:flex-row md:items-end gap-6 md:gap-12">
            <div>
              <p className="font-[family-name:var(--font-montserrat)] text-[var(--text-secondary)] text-sm md:text-base tracking-[0.08em] leading-relaxed">
                Connect the Dots,
                <br />
                Create the Constellation
              </p>
              <p className="text-[var(--text-secondary)] text-xs mt-2 opacity-70">
                個々の点が結びつき、まだ誰も見たことのない星座を描き出す
              </p>
            </div>

            <motion.a
              href="#tickets"
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              className="cta-gradient inline-flex items-center justify-center rounded-full font-[family-name:var(--font-montserrat)] font-bold text-white text-sm tracking-wider px-8 py-3.5 self-start"
            >
              Claim Your Dot
            </motion.a>
          </div>
        </motion.div>

        {/* Bottom row */}
        <motion.div
          initial={isReturning ? { opacity: 1 } : { opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: isReturning ? 0.3 : 3.2, duration: 1 }}
          className="flex items-end justify-between"
        >
          <div>
            <p className="font-[family-name:var(--font-space-mono)] text-[var(--text-primary)] text-2xl md:text-4xl font-bold tracking-tight">
              2026
            </p>
            <p className="font-[family-name:var(--font-space-mono)] text-[var(--text-secondary)] text-xs tracking-[0.15em] mt-1">
              11.14 SAT — 11.15 SUN
            </p>
          </div>

          <div className="flex flex-col items-center gap-2">
            <span className="font-[family-name:var(--font-montserrat)] text-[var(--text-secondary)] text-[9px] tracking-[0.3em] uppercase">
              Scroll
            </span>
            <motion.div
              animate={{ y: [0, 6, 0] }}
              transition={{ repeat: Infinity, duration: 2.5, ease: "easeInOut" }}
              className="w-px h-10 bg-gradient-to-b from-[var(--text-secondary)] to-transparent"
            />
          </div>
        </motion.div>
      </div>
    </section>
  );
}
