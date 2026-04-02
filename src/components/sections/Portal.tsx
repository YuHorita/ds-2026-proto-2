"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useState, useEffect } from "react";
import CTAButton from "../ui/CTAButton";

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
      className="relative z-10 flex flex-col justify-end min-h-screen px-6 md:px-12 pb-12 md:pb-20"
    >
      {/* Intro overlay */}
      <AnimatePresence>
        {showIntro && !isReturning && (
          <motion.div
            key="intro"
            className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-[var(--midnight-void)]"
            exit={{ opacity: 0 }}
            transition={{ duration: 0.6 }}
          >
            <motion.p
              initial={{ opacity: 0, letterSpacing: "0.5em" }}
              animate={{ opacity: 1, letterSpacing: "0.3em" }}
              transition={{ duration: 1.2, ease: "easeOut" }}
              className="font-[family-name:var(--font-montserrat)] font-bold text-xl md:text-2xl text-[var(--text-primary)] tracking-[0.3em]"
            >
              DESIGNSHIP
            </motion.p>
            <motion.div
              initial={{ scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ delay: 0.8, duration: 0.8, ease: "easeInOut" }}
              className="w-16 h-px bg-[var(--accent-primary)] mt-4"
            />
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.5 }}
              transition={{ delay: 1.6, duration: 0.8 }}
              className="font-[family-name:var(--font-space-mono)] text-xs text-[var(--text-secondary)] tracking-[0.25em] mt-4"
            >
              2026
            </motion.p>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Hero content — bottom-aligned, left-aligned for drama */}
      <motion.div
        initial={isReturning ? { opacity: 1 } : { opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: isReturning ? 0 : 2.8, duration: 0.8 }}
        className="max-w-7xl w-full"
      >
        {/* Mono label */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: isReturning ? 0.1 : 3.0, duration: 0.6 }}
          className="flex items-center gap-3 mb-6"
        >
          <span className="mono-label">[01]</span>
          <div className="h-px w-12 bg-[var(--line-active)]" />
          <span className="font-[family-name:var(--font-space-mono)] text-[var(--text-secondary)] text-xs tracking-[0.2em]">
            2026.11.14–15
          </span>
        </motion.div>

        {/* Main headline — massive typography */}
        <div className="mb-8">
          <motion.h1
            initial={isReturning ? {} : { opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: isReturning ? 0.1 : 3.1, duration: 0.7, ease: "easeOut" }}
            className="text-display"
          >
            <span className="block text-[var(--text-primary)]">The</span>
          </motion.h1>
          <motion.h1
            initial={isReturning ? {} : { opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: isReturning ? 0.15 : 3.25, duration: 0.7, ease: "easeOut" }}
            className="text-display"
          >
            <span className="block text-[var(--text-primary)]">Genesis</span>
          </motion.h1>
          <motion.h1
            initial={isReturning ? {} : { opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: isReturning ? 0.2 : 3.4, duration: 0.7, ease: "easeOut" }}
            className="text-display"
          >
            <span
              className="block bg-clip-text text-transparent"
              style={{ backgroundImage: "var(--accent-gradient)" }}
            >
              of New
            </span>
          </motion.h1>
          <motion.h1
            initial={isReturning ? {} : { opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: isReturning ? 0.25 : 3.55, duration: 0.7, ease: "easeOut" }}
            className="text-display"
          >
            <span
              className="block bg-clip-text text-transparent"
              style={{ backgroundImage: "var(--accent-gradient)" }}
            >
              Design.
            </span>
          </motion.h1>
        </div>

        {/* Sub info row */}
        <motion.div
          initial={isReturning ? {} : { opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: isReturning ? 0.3 : 3.8, duration: 0.6 }}
          className="flex flex-col md:flex-row md:items-end md:justify-between gap-8"
        >
          <div className="max-w-md">
            <p className="text-[var(--text-secondary)] text-sm md:text-base leading-relaxed mb-1">
              個々の点が結びつき、
            </p>
            <p className="text-[var(--text-secondary)] text-sm md:text-base leading-relaxed">
              まだ誰も見たことのない星座を描き出す。
            </p>
          </div>

          <div className="flex items-center gap-6">
            <CTAButton size="large">Claim Your Dot</CTAButton>
            <span className="hidden md:block font-[family-name:var(--font-space-mono)] text-[var(--text-secondary)] text-xs tracking-wider">
              Shibuya, Tokyo
            </span>
          </div>
        </motion.div>
      </motion.div>

      {/* Scroll line */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: isReturning ? 0.5 : 4.5, duration: 1 }}
        className="absolute bottom-4 right-6 md:right-12 flex flex-col items-center gap-2"
      >
        <span className="font-[family-name:var(--font-space-mono)] text-[var(--text-secondary)] text-[10px] tracking-[0.3em] [writing-mode:vertical-lr]">
          SCROLL
        </span>
        <motion.div
          animate={{ height: ["0%", "100%", "0%"] }}
          transition={{ repeat: Infinity, duration: 2.5, ease: "easeInOut" }}
          className="w-px bg-[var(--accent-primary)] max-h-12"
          style={{ height: 48 }}
        />
      </motion.div>
    </section>
  );
}
