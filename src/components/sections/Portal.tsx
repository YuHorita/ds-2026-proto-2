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
            className="fixed inset-0 z-50 flex items-center justify-center bg-[var(--midnight-void)]"
            exit={{ opacity: 0 }}
            transition={{ duration: 0.5 }}
          >
            {/* Logo animation */}
            <motion.div
              initial={{ scale: 1.2, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.8, ease: "easeOut" }}
            >
              <motion.div
                animate={{ scale: 0.6, y: -100 }}
                transition={{ delay: 0.8, duration: 0.7, ease: "easeInOut" }}
              >
                <DesignshipLogo className="w-[300px] md:w-[400px]" />
              </motion.div>
            </motion.div>

            {/* Tagline */}
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 2.0, duration: 0.8 }}
              className="absolute bottom-[35%] font-[family-name:var(--font-montserrat)] text-lg md:text-xl text-[var(--text-secondary)] tracking-[0.15em]"
            >
              Connect the Dots, Create the Constellation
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
        className="flex flex-col items-center text-center max-w-5xl"
      >
        <DesignshipLogo className="w-[200px] md:w-[300px] mb-4" />

        <p className="font-[family-name:var(--font-space-mono)] text-[var(--text-accent)] text-sm md:text-base tracking-[0.2em] mb-6">
          2026
        </p>

        <h1
          className="font-[family-name:var(--font-montserrat)] font-extrabold tracking-tight leading-none mb-6"
          style={{ fontSize: "var(--text-hero)" }}
        >
          <span className="block text-[var(--text-primary)]">
            The Genesis of
          </span>
          <span
            className="block bg-clip-text text-transparent"
            style={{ backgroundImage: "var(--accent-gradient)" }}
          >
            New Design
          </span>
        </h1>

        <p className="font-[family-name:var(--font-montserrat)] text-[var(--text-secondary)] text-base md:text-lg tracking-[0.1em] mb-4">
          Connect the Dots, Create the Constellation
        </p>
        <p className="text-[var(--text-secondary)] text-sm md:text-base mb-10">
          個々の点が結びつき、まだ誰も見たことのない星座を描き出す
        </p>

        <div className="flex flex-col sm:flex-row gap-4 items-center">
          <CTAButton size="large">Claim Your Dot</CTAButton>
          <p className="font-[family-name:var(--font-space-mono)] text-[var(--text-secondary)] text-xs tracking-wider">
            2026.11.14–15 / Shibuya, Tokyo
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
        <span className="text-[var(--text-secondary)] text-xs tracking-widest font-[family-name:var(--font-montserrat)] uppercase">
          Scroll
        </span>
        <motion.div
          animate={{ y: [0, 6, 0] }}
          transition={{ repeat: Infinity, duration: 2, ease: "easeInOut" }}
          className="w-px h-8 bg-gradient-to-b from-[var(--text-secondary)] to-transparent"
        />
      </motion.div>
    </section>
  );
}
