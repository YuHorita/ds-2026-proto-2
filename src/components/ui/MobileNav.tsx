"use client";

import { motion, useScroll, useMotionValueEvent } from "framer-motion";
import { useState } from "react";

const navItems = [
  {
    id: "manifesto",
    label: "About",
    icon: (
      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <circle cx="12" cy="12" r="10" />
        <path d="M12 16v-4M12 8h.01" />
      </svg>
    ),
  },
  {
    id: "speakers",
    label: "Speakers",
    icon: (
      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <path d="M17 21v-2a4 4 0 00-4-4H5a4 4 0 00-4 4v2" />
        <circle cx="9" cy="7" r="4" />
        <path d="M23 21v-2a4 4 0 00-3-3.87M16 3.13a4 4 0 010 7.75" />
      </svg>
    ),
  },
  {
    id: "program",
    label: "Program",
    icon: (
      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <rect x="3" y="4" width="18" height="18" rx="2" />
        <path d="M16 2v4M8 2v4M3 10h18" />
      </svg>
    ),
  },
];

export default function MobileNav() {
  const [visible, setVisible] = useState(true);
  const { scrollY } = useScroll();
  const [lastY, setLastY] = useState(0);

  useMotionValueEvent(scrollY, "change", (current) => {
    if (current < 100) {
      setVisible(true);
      setLastY(current);
      return;
    }
    const diff = current - lastY;
    if (Math.abs(diff) > 10) {
      setVisible(diff < 0);
      setLastY(current);
    }
  });

  return (
    <motion.nav
      initial={{ y: 100 }}
      animate={{ y: visible ? 0 : 100 }}
      transition={{ duration: 0.3, ease: "easeInOut" }}
      className="fixed bottom-4 left-4 right-4 z-40 lg:hidden"
      aria-label="Mobile navigation"
    >
      <div className="flex items-center justify-between bg-[var(--midnight-surface)]/90 backdrop-blur-lg border border-[var(--line-subtle)] rounded-full px-1.5 py-1.5">
        {navItems.map((item) => (
          <a
            key={item.id}
            href={`#${item.id}`}
            className="flex flex-col items-center gap-0.5 px-4 py-1.5 text-[var(--text-secondary)] hover:text-[var(--text-primary)] transition-colors min-w-[44px] min-h-[44px] justify-center"
            aria-label={item.label}
          >
            {item.icon}
            <span className="text-[8px] tracking-[0.1em] font-[family-name:var(--font-montserrat)] uppercase">
              {item.label}
            </span>
          </a>
        ))}

        {/* CTA */}
        <a
          href="#tickets"
          className="cta-gradient px-5 py-2.5 rounded-full text-white text-[11px] font-[family-name:var(--font-montserrat)] font-bold tracking-wider min-w-[44px] min-h-[44px] flex items-center justify-center"
        >
          Tickets
        </a>
      </div>
    </motion.nav>
  );
}
