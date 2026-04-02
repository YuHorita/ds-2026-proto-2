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
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.5, duration: 0.5 }}
      className={`
        fixed top-0 left-0 right-0 z-40
        flex items-center justify-between
        px-6 md:px-8 lg:px-12
        py-4 md:py-5
        transition-all duration-300
        ${scrolled ? "bg-[var(--midnight-void)]/80 backdrop-blur-md border-b border-[var(--line-subtle)]/50" : ""}
      `}
    >
      {/* Logo */}
      <a href="#portal" className="font-[family-name:var(--font-montserrat)] font-extrabold text-[var(--text-primary)] text-sm tracking-[0.15em]">
        DS
        <span className="text-[var(--text-secondary)] font-normal ml-1 text-xs tracking-[0.1em]">
          2026
        </span>
      </a>

      {/* Right side */}
      <div className="flex items-center gap-6">
        <span className="hidden md:inline font-[family-name:var(--font-space-mono)] text-[var(--text-secondary)] text-[10px] tracking-[0.2em]">
          11.14–15 SHIBUYA
        </span>
        <a
          href="#tickets"
          className="cta-gradient px-5 py-2 rounded-full text-white text-[11px] font-[family-name:var(--font-montserrat)] font-bold tracking-[0.1em]"
        >
          Get Tickets
        </a>
      </div>
    </motion.header>
  );
}
