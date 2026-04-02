"use client";

import { motion } from "framer-motion";
import SectionLabel from "../ui/SectionLabel";

export default function Manifesto() {
  return (
    <section
      id="manifesto"
      className="relative z-10 section-padding flex items-center justify-center min-h-[70vh]"
    >
      <div className="max-w-3xl mx-auto section-backdrop">
        <SectionLabel number="02" label="コンセプト" />

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-50px" }}
          transition={{ duration: 0.7 }}
          className="mb-12"
        >
          <h2
            className="font-bold leading-[1.5] md:leading-[1.4] text-[var(--text-primary)] mb-12"
            style={{ fontSize: "clamp(1.3rem, 3vw, 2rem)" }}
          >
            産業革命によって誕生した「デザイン」は、
            <br />
            現代にいたるまでその意味と対象を
            <br className="hidden md:inline" />
            広げ続けてきました。
          </h2>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2, duration: 0.7 }}
          className="space-y-6 mb-12"
        >
          <p className="text-[var(--text-secondary)] text-base md:text-lg leading-[1.9]">
            いまやデザイナーがすべてのデザインを司るのは実質不可能。
            我々は数多ある星の中から星座を見出すがごとく、
            氾濫したデザインに意味づけをおこなう必要があります。
          </p>

          <p className="text-[var(--text-secondary)] text-base md:text-lg leading-[1.9]">
            Designshipはデザインが広がりすぎたそんな時代の中で、
            デザイナーひとりひとりの物語に沿って、
            デザイン同士を接続する機会を提供します。
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.4, duration: 0.7 }}
        >
          <p
            className="text-base md:text-lg leading-[1.9] font-medium"
            style={{ color: "var(--accent-warm-light)" }}
          >
            最前線のデザインを学び、第一線のデザイナーと語り合う、
            <br className="hidden md:inline" />
            年に一度のデザインの祭典をお楽しみください。
          </p>
        </motion.div>

        {/* Warm decorative line */}
        <motion.div
          initial={{ scaleX: 0 }}
          whileInView={{ scaleX: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.6, duration: 1, ease: "easeInOut" }}
          className="mt-16 h-px warm-line max-w-xs"
          style={{ transformOrigin: "left" }}
        />
      </div>
    </section>
  );
}
