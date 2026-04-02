"use client";

import { motion, useScroll, useMotionValueEvent } from "framer-motion";
import { useState } from "react";

export default function TopBar() {
  const [scrolled, setScrolled] = useState(false);
  const { scrollY } = useScroll();

  useMotionValueEvent(scrollY, "change", (current) => {
    setScrolled(current > 80);
  });

  return (
    <motion.header
      initial={{ opacity: 0, y: -10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.3, duration: 0.5 }}
      className={`
        fixed top-0 left-0 right-0 z-40
        flex items-center justify-between
        px-6 md:px-10 py-4
        transition-all duration-300
        ${scrolled ? "bg-[var(--midnight-void)]/80 backdrop-blur-md border-b border-[var(--line-subtle)]/50" : ""}
      `}
    >
      {/* Logo mark */}
      <a
        href="#portal"
        className={`
          font-[family-name:var(--font-montserrat)] font-bold text-sm tracking-[0.15em] text-[var(--text-primary)]
          transition-opacity duration-300
          ${scrolled ? "opacity-100" : "opacity-0"}
        `}
      >
        DESIGNSHIP
      </a>

      {/* Right side */}
      <a
        href="#tickets"
        className="hidden md:inline-flex cta-gradient px-5 py-2 rounded-full text-white text-xs font-[family-name:var(--font-montserrat)] font-bold tracking-wider"
      >
        Get Tickets
      </a>
    </motion.header>
  );
}
