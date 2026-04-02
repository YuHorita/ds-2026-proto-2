"use client";

import { motion } from "framer-motion";
import { useRef } from "react";

const speakers = [
  {
    name: "Coming Soon",
    nameJa: "近日発表",
    title: "Keynote Speaker",
    color: "var(--accent-secondary)",
    index: "01",
  },
  {
    name: "Coming Soon",
    nameJa: "近日発表",
    title: "Design Systems",
    color: "var(--accent-primary)",
    index: "02",
  },
  {
    name: "Coming Soon",
    nameJa: "近日発表",
    title: "UX Research",
    color: "var(--brand-cyan)",
    index: "03",
  },
  {
    name: "Coming Soon",
    nameJa: "近日発表",
    title: "Product Design",
    color: "var(--brand-neonblue)",
    index: "04",
  },
  {
    name: "Coming Soon",
    nameJa: "近日発表",
    title: "Creative Direction",
    color: "var(--accent-secondary)",
    index: "05",
  },
  {
    name: "Coming Soon",
    nameJa: "近日発表",
    title: "AI & Design",
    color: "var(--accent-primary)",
    index: "06",
  },
];

export default function Speakers() {
  const scrollRef = useRef<HTMLDivElement>(null);

  return (
    <section id="speakers" className="relative z-10 section-padding overflow-hidden">
      <div className="max-w-7xl mx-auto mb-12">
        {/* Section label */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="flex items-center gap-3 mb-12"
        >
          <span className="mono-label">[04]</span>
          <div className="h-px w-8 bg-[var(--line-active)]" />
          <span className="font-[family-name:var(--font-montserrat)] text-[var(--text-secondary)] text-xs tracking-[0.2em] uppercase">
            Speakers
          </span>
        </motion.div>

        {/* Heading — big, left-aligned */}
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4 mb-4">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="font-[family-name:var(--font-montserrat)] font-extrabold tracking-tight leading-none"
            style={{ fontSize: "clamp(2rem, 5vw, 4rem)" }}
          >
            Your North
            <br />
            <span
              className="bg-clip-text text-transparent"
              style={{ backgroundImage: "var(--accent-gradient)" }}
            >
              Stars.
            </span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-[var(--text-secondary)] text-sm md:text-base md:text-right"
          >
            あなたの道標
          </motion.p>
        </div>
      </div>

      {/* Horizontal scroll cards — break out of container for edge-to-edge feel */}
      <div
        ref={scrollRef}
        className="flex gap-4 md:gap-5 overflow-x-auto scrollbar-hide px-6 md:px-12 pb-4"
      >
        {speakers.map((speaker, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-30px" }}
            transition={{ delay: i * 0.08, duration: 0.5 }}
            className="
              flex-shrink-0 w-[260px] md:w-[300px]
              card rounded-lg
              p-0 overflow-hidden
              group cursor-default
            "
          >
            {/* Placeholder avatar area — taller, with number overlay */}
            <div
              className="relative w-full aspect-[3/4] flex items-end p-5"
              style={{
                background: `linear-gradient(180deg, var(--midnight-elevated) 0%, ${speaker.color}15 100%)`,
              }}
            >
              {/* Index number */}
              <span
                className="absolute top-4 right-5 font-[family-name:var(--font-space-mono)] text-6xl font-bold opacity-[0.06] leading-none"
                style={{ color: speaker.color }}
              >
                {speaker.index}
              </span>
              {/* Person silhouette icon */}
              <svg
                width="40"
                height="40"
                viewBox="0 0 48 48"
                fill="none"
                className="opacity-20 absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2"
              >
                <circle cx="24" cy="18" r="10" stroke={speaker.color} strokeWidth="1" />
                <path
                  d="M8 44c0-8.837 7.163-16 16-16s16 7.163 16 16"
                  stroke={speaker.color}
                  strokeWidth="1"
                />
              </svg>
              {/* Category tag at bottom */}
              <span
                className="relative z-10 font-[family-name:var(--font-montserrat)] text-[10px] tracking-[0.2em] uppercase"
                style={{ color: speaker.color }}
              >
                {speaker.title}
              </span>
            </div>

            {/* Text */}
            <div className="p-5 border-t border-[var(--line-subtle)]">
              <p className="font-[family-name:var(--font-montserrat)] font-bold text-base text-[var(--text-primary)]">
                {speaker.name}
              </p>
              <p className="text-[var(--text-secondary)] text-xs mt-1">
                {speaker.nameJa}
              </p>
            </div>
          </motion.div>
        ))}

        {/* Trailing spacer for scroll padding */}
        <div className="flex-shrink-0 w-4 md:w-8" aria-hidden="true" />
      </div>
    </section>
  );
}
