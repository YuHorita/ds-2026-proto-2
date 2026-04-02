"use client";

import { motion } from "framer-motion";
import { useState } from "react";

const testimonials = [
  {
    quote: "デザインの可能性が広がった2日間でした",
    name: "参加者 A",
    role: "UX Designer",
  },
  {
    quote: "同じ志を持つ人たちとの出会いが最大の収穫",
    name: "参加者 B",
    role: "Product Designer",
  },
  {
    quote: "インスピレーションの嵐。来年も絶対参加する",
    name: "参加者 C",
    role: "Art Director",
  },
];

export default function Experience() {
  const [isExpanded, setIsExpanded] = useState(false);

  return (
    <section id="experience" className="relative z-10 section-padding">
      <div className="max-w-6xl mx-auto">
        {/* Section label */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="flex items-center gap-3 mb-12"
        >
          <span className="mono-label">[06]</span>
          <div className="h-px w-8 bg-[var(--line-active)]" />
          <span className="font-[family-name:var(--font-montserrat)] text-[var(--text-secondary)] text-xs tracking-[0.2em] uppercase">
            Experience
          </span>
        </motion.div>

        {/* Heading */}
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4 mb-16">
          <div>
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="font-[family-name:var(--font-montserrat)] font-extrabold tracking-tight leading-none"
              style={{ fontSize: "clamp(2rem, 5vw, 4rem)" }}
            >
              Last Year&apos;s
              <br />
              <span
                className="bg-clip-text text-transparent"
                style={{ backgroundImage: "var(--accent-gradient)" }}
              >
                Universe.
              </span>
            </motion.h2>
          </div>
          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-[var(--text-secondary)] text-sm"
          >
            昨年の宇宙を覗く
          </motion.p>
        </div>

        {/* Video Window — the "窓" */}
        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.8, ease: [0.25, 0.1, 0.25, 1] }}
          className="mb-20"
        >
          <motion.div
            layout
            onClick={() => setIsExpanded(!isExpanded)}
            className={`
              mx-auto cursor-pointer overflow-hidden
              border border-[var(--line-subtle)]
              transition-all duration-700 ease-out
              ${isExpanded ? "rounded-lg w-full" : "rounded-2xl w-full max-w-3xl"}
            `}
          >
            <div
              className="w-full aspect-video flex flex-col items-center justify-center relative"
              style={{
                background:
                  "radial-gradient(ellipse at center, var(--midnight-elevated) 0%, var(--midnight-void) 100%)",
              }}
            >
              {/* Play button — minimal */}
              <motion.button
                whileHover={{ scale: 1.08 }}
                whileTap={{ scale: 0.95 }}
                className="w-16 h-16 md:w-20 md:h-20 rounded-full border border-[var(--text-primary)]/30 flex items-center justify-center hover:border-[var(--text-primary)]/60 transition-colors"
                aria-label="Play video"
              >
                <svg
                  width="20"
                  height="20"
                  viewBox="0 0 24 24"
                  fill="var(--text-primary)"
                  className="ml-1"
                >
                  <path d="M8 5v14l11-7z" />
                </svg>
              </motion.button>
              <p className="text-[var(--text-secondary)] text-xs mt-4 font-[family-name:var(--font-space-mono)] tracking-wider">
                Designship 2025 Digest
              </p>

              {/* Corner decorations */}
              <div className="absolute top-4 left-4 w-4 h-4 border-t border-l border-[var(--line-active)]" />
              <div className="absolute top-4 right-4 w-4 h-4 border-t border-r border-[var(--line-active)]" />
              <div className="absolute bottom-4 left-4 w-4 h-4 border-b border-l border-[var(--line-active)]" />
              <div className="absolute bottom-4 right-4 w-4 h-4 border-b border-r border-[var(--line-active)]" />
            </div>
          </motion.div>
        </motion.div>

        {/* Testimonials — horizontal layout with left border accent */}
        <div className="grid md:grid-cols-3 gap-6">
          {testimonials.map((t, i) => (
            <motion.blockquote
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1, duration: 0.5 }}
              className="border-l border-[var(--accent-primary)]/30 pl-6 py-2"
            >
              <p className="text-[var(--text-primary)] text-sm leading-[1.8] mb-4">
                {t.quote}
              </p>
              <footer className="flex items-center gap-2">
                <span
                  className="w-1 h-1 rounded-full"
                  style={{ backgroundColor: "var(--accent-secondary)" }}
                />
                <span className="text-[var(--accent-secondary)] text-xs font-medium">
                  {t.name}
                </span>
                <span className="text-[var(--text-secondary)] text-xs">
                  / {t.role}
                </span>
              </footer>
            </motion.blockquote>
          ))}
        </div>
      </div>
    </section>
  );
}
