"use client";

import { motion } from "framer-motion";

const words = [
  { text: "Connect", accent: false },
  { text: "the", accent: false },
  { text: "Dots,", accent: true },
  { text: "Create", accent: false },
  { text: "the", accent: false },
  { text: "Constellation.", accent: true },
];

export default function Manifesto() {
  return (
    <section
      id="manifesto"
      className="relative z-10 section-padding min-h-[80vh] flex items-center"
    >
      <div className="max-w-7xl mx-auto w-full">
        {/* Section label */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="flex items-center gap-3 mb-16 md:mb-24"
        >
          <span className="mono-label">[02]</span>
          <div className="h-px w-8 bg-[var(--line-active)]" />
          <span className="font-[family-name:var(--font-montserrat)] text-[var(--text-secondary)] text-xs tracking-[0.2em] uppercase">
            Manifesto
          </span>
        </motion.div>

        {/* Statement — massive, wrapping naturally */}
        <h2 className="font-[family-name:var(--font-montserrat)] font-extrabold leading-[0.95] tracking-tight mb-16 md:mb-24"
          style={{ fontSize: "clamp(2.5rem, 7vw, 6rem)" }}
        >
          {words.map((word, i) => (
            <motion.span
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{
                delay: i * 0.08,
                duration: 0.6,
                ease: [0.25, 0.1, 0.25, 1],
              }}
              className={`inline-block mr-[0.25em] ${
                word.accent
                  ? "bg-clip-text text-transparent"
                  : "text-[var(--text-primary)]"
              }`}
              style={
                word.accent
                  ? { backgroundImage: "var(--accent-gradient)" }
                  : undefined
              }
            >
              {word.text}
            </motion.span>
          ))}
        </h2>

        {/* Two-column manifesto text */}
        <div className="grid md:grid-cols-2 gap-8 md:gap-16 max-w-4xl">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.5, duration: 0.6 }}
          >
            <p className="text-[var(--text-secondary)] text-sm md:text-base leading-[1.8]">
              デザインの世界に散らばる無数の点。
              それぞれが独自の光を放つデザイナーたち。
              その点と点が出会い、結びつくとき、
              まだ誰も見たことのない星座が生まれる。
            </p>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.65, duration: 0.6 }}
          >
            <p className="text-[var(--text-primary)] text-sm md:text-base leading-[1.8] font-medium">
              Designship 2026 ——
              あなたの点を、ここに。
            </p>
            <div className="mt-6 h-px bg-gradient-to-r from-[var(--accent-primary)] to-transparent w-24" />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
