"use client";

import { motion } from "framer-motion";

export default function SectionLabel({
  number,
  label,
}: {
  number: string;
  label: string;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, x: -20 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration: 0.5 }}
      className="flex items-center gap-3 mb-8"
    >
      <span className="font-[family-name:var(--font-space-mono)] text-[var(--text-accent)] text-sm tracking-wider">
        [{number}]
      </span>
      <div className="h-px w-8 bg-[var(--line-active)]" />
      <span className="font-[family-name:var(--font-montserrat)] text-[var(--text-secondary)] text-xs tracking-[0.2em] uppercase">
        {label}
      </span>
    </motion.div>
  );
}
