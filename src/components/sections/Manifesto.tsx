"use client";

import { motion } from "framer-motion";

const lines = [
  { text: "Connect", accent: false },
  { text: "the Dots,", accent: true },
  { text: "Create", accent: false },
  { text: "the", accent: false },
  { text: "Constellation", accent: true },
];

export default function Manifesto() {
  return (
    <section
      id="manifesto"
      className="relative z-10 section-padding"
    >
      <div className="max-w-7xl mx-auto">
        {/* Section label */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.5 }}
          className="flex items-center gap-3 mb-16 md:mb-24"
        >
          <span className="font-[family-name:var(--font-space-mono)] text-[var(--text-accent)] text-sm tracking-wider">
            [02]
          </span>
          <div className="h-px w-8 bg-[var(--line-active)]" />
          <span className="font-[family-name:var(--font-montserrat)] text-[var(--text-secondary)] text-[10px] tracking-[0.25em] uppercase">
            Manifesto
          </span>
        </motion.div>

        {/* Large typographic statement */}
        <div className="mb-16 md:mb-24">
          <h2 className="font-[family-name:var(--font-montserrat)] font-extrabold leading-[0.9] tracking-[-0.02em]" style={{ fontSize: "var(--text-hero)" }}>
            {lines.map((line, i) => (
              <motion.span
                key={i}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-80px" }}
                transition={{
                  delay: i * 0.08,
                  duration: 0.7,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className={`inline-block mr-[0.25em] ${
                  line.accent
                    ? "bg-clip-text text-transparent"
                    : "text-[var(--text-primary)]"
                }`}
                style={
                  line.accent
                    ? { backgroundImage: "var(--accent-gradient)" }
                    : undefined
                }
              >
                {line.text}
              </motion.span>
            ))}
          </h2>
        </div>

        {/* Accent line */}
        <motion.div
          initial={{ scaleX: 0 }}
          whileInView={{ scaleX: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
          className="hr-accent mb-16 md:mb-24 origin-left"
        />

        {/* Body copy — offset to the right for asymmetry */}
        <div className="md:ml-auto md:max-w-lg lg:max-w-xl">
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2, duration: 0.6 }}
            className="text-[var(--text-secondary)] text-base md:text-lg leading-[1.9] mb-6"
          >
            デザインの世界に散らばる無数の点。
            <br />
            それぞれが独自の光を放つデザイナーたち。
          </motion.p>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.35, duration: 0.6 }}
            className="text-[var(--text-secondary)] text-base md:text-lg leading-[1.9] mb-10"
          >
            その点と点が出会い、結びつくとき、
            <br />
            まだ誰も見たことのない星座が生まれる。
          </motion.p>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.5, duration: 0.6 }}
            className="text-[var(--text-primary)] text-lg md:text-xl font-bold leading-relaxed"
          >
            Designship 2026 ——
            <br />
            あなたの点を、ここに。
          </motion.p>
        </div>
      </div>
    </section>
  );
}
