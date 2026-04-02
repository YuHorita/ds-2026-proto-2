"use client";

import { motion } from "framer-motion";
import SectionLabel from "../ui/SectionLabel";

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
  return (
    <section id="experience" className="relative z-10 section-padding">
      <div className="max-w-6xl mx-auto">
        <SectionLabel number="06" label="Experience" />

        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="font-[family-name:var(--font-montserrat)] font-extrabold text-3xl md:text-5xl mb-2 tracking-tight"
        >
          Last Year&apos;s
          <br />
          <span className="bg-clip-text text-transparent" style={{ backgroundImage: "var(--accent-gradient)" }}>
            Universe
          </span>
        </motion.h2>
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.15 }}
          className="text-[var(--text-secondary)] text-sm mb-14 md:mb-20"
        >
          昨年の宇宙を覗く
        </motion.p>

        {/* Video "Window" */}
        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          className="relative mb-20 md:mb-24"
        >
          <div className="mx-auto max-w-4xl">
            <div className="relative aspect-video rounded-lg border border-[var(--line-subtle)] overflow-hidden group cursor-pointer">
              {/* Video placeholder */}
              <div
                className="absolute inset-0 flex flex-col items-center justify-center transition-colors duration-300 group-hover:bg-[var(--midnight-elevated)]"
                style={{
                  background:
                    "linear-gradient(160deg, var(--midnight-surface) 0%, #1B1D2740 50%, var(--midnight-elevated) 100%)",
                }}
              >
                {/* Play button */}
                <motion.div
                  whileHover={{ scale: 1.08 }}
                  className="w-16 h-16 md:w-20 md:h-20 rounded-full border border-[var(--text-primary)]/30 flex items-center justify-center mb-4 group-hover:border-[var(--text-primary)]/60 transition-colors"
                >
                  <svg
                    width="20"
                    height="20"
                    viewBox="0 0 24 24"
                    fill="var(--text-primary)"
                    className="ml-1 opacity-50 group-hover:opacity-80 transition-opacity"
                  >
                    <path d="M8 5v14l11-7z" />
                  </svg>
                </motion.div>
                <p className="font-[family-name:var(--font-space-mono)] text-[var(--text-secondary)] text-xs tracking-[0.15em]">
                  DESIGNSHIP 2025 DIGEST
                </p>
              </div>

              {/* Corner accents */}
              <div className="absolute top-0 left-0 w-6 h-6 border-t border-l border-[var(--accent-primary)]/30 rounded-tl-lg" />
              <div className="absolute top-0 right-0 w-6 h-6 border-t border-r border-[var(--accent-primary)]/30 rounded-tr-lg" />
              <div className="absolute bottom-0 left-0 w-6 h-6 border-b border-l border-[var(--accent-primary)]/30 rounded-bl-lg" />
              <div className="absolute bottom-0 right-0 w-6 h-6 border-b border-r border-[var(--accent-primary)]/30 rounded-br-lg" />
            </div>
          </div>
        </motion.div>

        {/* Testimonials */}
        <div className="grid md:grid-cols-3 gap-4 md:gap-6">
          {testimonials.map((t, i) => (
            <motion.blockquote
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1, duration: 0.5 }}
              className="relative p-6 md:p-8 rounded-lg border border-[var(--line-subtle)] bg-[var(--midnight-surface)] hover:bg-[var(--midnight-elevated)] transition-colors duration-200"
            >
              {/* Quote mark */}
              <span className="font-[family-name:var(--font-montserrat)] text-[var(--accent-primary)] text-3xl leading-none opacity-30 block mb-3">
                &ldquo;
              </span>

              <p className="text-[var(--text-primary)] text-sm leading-[1.8] mb-6">
                {t.quote}
              </p>

              <footer className="flex items-center gap-3">
                {/* Avatar placeholder */}
                <div className="w-8 h-8 rounded-full bg-[var(--midnight-elevated)] flex items-center justify-center">
                  <span className="text-[var(--text-secondary)] text-[10px] font-[family-name:var(--font-montserrat)] font-bold">
                    {t.name.slice(-1)}
                  </span>
                </div>
                <div>
                  <p className="text-sm font-medium" style={{ color: "var(--accent-secondary)" }}>
                    {t.name}
                  </p>
                  <p className="text-[var(--text-secondary)] text-[11px] mt-0.5 font-[family-name:var(--font-montserrat)] tracking-wider">
                    {t.role}
                  </p>
                </div>
              </footer>
            </motion.blockquote>
          ))}
        </div>
      </div>
    </section>
  );
}
