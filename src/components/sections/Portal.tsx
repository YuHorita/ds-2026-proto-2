"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useState, useEffect } from "react";
import CTAButton from "../ui/CTAButton";

function DesignshipLogo({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 400 60"
      className={className}
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-label="Designship 2026"
    >
      <text
        x="50%"
        y="50%"
        dominantBaseline="central"
        textAnchor="middle"
        fill="var(--text-primary)"
        fontFamily="var(--font-montserrat), Montserrat, sans-serif"
        fontWeight="800"
        fontSize="40"
        letterSpacing="4"
      >
        DESIGNSHIP
      </text>
    </svg>
  );
}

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
      const timer = setTimeout(() => setShowIntro(false), 3200);
      return () => clearTimeout(timer);
    }
  }, []);

  return (
    <section
      id="portal"
      className="relative z-10 flex flex-col items-center justify-center min-h-screen px-6"
    >
      <AnimatePresence>
        {showIntro && !isReturning && (
          <motion.div
            key="intro"
            className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-[var(--midnight-void)]"
            exit={{ opacity: 0 }}
            transition={{ duration: 0.5 }}
          >
            <motion.div
              initial={{ scale: 1.1, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.8, ease: "easeOut" }}
            >
              <DesignshipLogo className="w-[260px] md:w-[360px]" />
            </motion.div>

            <motion.p
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1.4, duration: 0.8 }}
              className="mt-8 text-[var(--text-secondary)] text-base md:text-lg tracking-wide"
            >
              なぜあなたは、デザインをするのですか？
            </motion.p>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Main Hero Content */}
      <motion.div
        initial={isReturning ? { opacity: 1, y: 0 } : { opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{
          delay: isReturning ? 0 : 3.0,
          duration: isReturning ? 0.3 : 0.8,
        }}
        className="flex flex-col items-center text-center max-w-4xl section-backdrop"
      >
        <DesignshipLogo className="w-[180px] md:w-[280px] mb-3" />

        <p className="font-[family-name:var(--font-space-mono)] text-[var(--text-secondary)] text-xs md:text-sm tracking-[0.25em] mb-10">
          2026.11.14–15 — Shibuya, Tokyo
        </p>

        <h1
          className="leading-[1.3] md:leading-[1.2] mb-8"
          style={{ fontSize: "clamp(1.8rem, 5vw, 3.5rem)" }}
        >
          <span className="block text-[var(--text-primary)] font-bold">
            なぜあなたは、
          </span>
          <span
            className="block font-bold mt-1"
            style={{ color: "var(--accent-warm)" }}
          >
            デザインをするのですか？
          </span>
        </h1>

        <p className="text-[var(--text-secondary)] text-sm md:text-base leading-relaxed max-w-lg mb-12">
          デザインが広がりすぎた時代の中で、
          <br className="hidden md:inline" />
          もう一度、あなた自身の物語から始めよう。
        </p>

        <div className="flex flex-col items-center gap-6">
          <CTAButton size="large">チケットを手に入れる</CTAButton>
          <p className="text-[var(--text-secondary)] text-xs tracking-wide">
            日本最大級のデザインカンファレンス
          </p>
        </div>
      </motion.div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: isReturning ? 1 : 4, duration: 1 }}
        className="absolute bottom-8 flex flex-col items-center gap-2"
      >
        <motion.div
          animate={{ y: [0, 6, 0] }}
          transition={{ repeat: Infinity, duration: 2.5, ease: "easeInOut" }}
          className="w-px h-10 bg-gradient-to-b from-[var(--accent-warm-light)] to-transparent opacity-40"
        />
      </motion.div>
    </section>
  );
}
