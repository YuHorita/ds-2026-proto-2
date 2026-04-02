"use client";

import { motion } from "framer-motion";

export default function TopBar() {
  return (
    <motion.header
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.5, duration: 0.5 }}
      className="fixed top-0 right-0 z-40 p-4 md:p-6 flex items-center gap-4"
    >
      <a
        href="#tickets"
        className="hidden md:inline-flex cta-gradient px-5 py-2 rounded-full text-white text-xs font-[family-name:var(--font-montserrat)] font-bold tracking-wider"
      >
        Get Tickets
      </a>
    </motion.header>
  );
}
