"use client";

import { motion } from "framer-motion";
import SectionLabel from "../ui/SectionLabel";

const words = ["Connect", "the", "Dots,", "Create", "the", "Constellation"];

export default function Manifesto() {
  return (
    <section
      id="manifesto"
      className="relative z-10 section-padding flex items-center justify-center min-h-[70vh]"
    >
      <div className="max-w-4xl mx-auto text-center">
        <SectionLabel number="02" label="Manifesto" />

        <div className="mb-10">
          <h2 className="font-[family-name:var(--font-montserrat)] font-extrabold text-3xl md:text-5xl lg:text-6xl leading-tight tracking-tight">
            {words.map((word, i) => (
              <motion.span
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{
                  delay: i * 0.1,
                  duration: 0.5,
                  ease: "easeOut",
                }}
                className={`inline-block mr-[0.3em] ${
                  word === "Dots," || word === "Constellation"
                    ? "bg-clip-text text-transparent"
                    : "text-[var(--text-primary)]"
                }`}
                style={
                  word === "Dots," || word === "Constellation"
                    ? { backgroundImage: "var(--accent-gradient)" }
                    : undefined
                }
              >
                {word}
              </motion.span>
            ))}
          </h2>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.6, duration: 0.6 }}
          className="max-w-2xl mx-auto space-y-4"
        >
          <p className="text-[var(--text-secondary)] text-base md:text-lg leading-relaxed">
            デザインの世界に散らばる無数の点。
            <br />
            それぞれが独自の光を放つデザイナーたち。
          </p>
          <p className="text-[var(--text-secondary)] text-base md:text-lg leading-relaxed">
            その点と点が出会い、結びつくとき、
            <br />
            まだ誰も見たことのない星座が生まれる。
          </p>
          <p className="text-[var(--text-primary)] text-lg md:text-xl font-bold leading-relaxed mt-8">
            Designship 2026 ——
            <br />
            あなたの点を、ここに。
          </p>
        </motion.div>

        {/* Decorative line */}
        <motion.div
          initial={{ scaleX: 0 }}
          whileInView={{ scaleX: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.8, duration: 1, ease: "easeInOut" }}
          className="mt-16 h-px bg-gradient-to-r from-transparent via-[var(--accent-primary)] to-transparent max-w-md mx-auto"
        />
      </div>
    </section>
  );
}
