"use client";

import { motion } from "framer-motion";
import { useRef } from "react";
import SectionLabel from "../ui/SectionLabel";

const speakers = [
  {
    name: "Coming Soon",
    nameJa: "近日発表",
    title: "Keynote Speaker",
    color: "var(--accent-secondary)",
  },
  {
    name: "Coming Soon",
    nameJa: "近日発表",
    title: "Design Systems",
    color: "var(--accent-primary)",
  },
  {
    name: "Coming Soon",
    nameJa: "近日発表",
    title: "UX Research",
    color: "var(--brand-cyan)",
  },
  {
    name: "Coming Soon",
    nameJa: "近日発表",
    title: "Product Design",
    color: "var(--brand-neonblue)",
  },
  {
    name: "Coming Soon",
    nameJa: "近日発表",
    title: "Creative Direction",
    color: "var(--accent-secondary)",
  },
  {
    name: "Coming Soon",
    nameJa: "近日発表",
    title: "AI & Design",
    color: "var(--accent-primary)",
  },
];

export default function Speakers() {
  const scrollRef = useRef<HTMLDivElement>(null);

  return (
    <section id="speakers" className="relative z-10 section-padding">
      <div className="max-w-7xl mx-auto">
        <SectionLabel number="04" label="Speakers" />

        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="font-[family-name:var(--font-montserrat)] font-extrabold text-2xl md:text-4xl mb-2 tracking-tight"
        >
          Your North Stars
        </motion.h2>
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
          className="text-[var(--text-secondary)] mb-10"
        >
          あなたの道標
        </motion.p>

        {/* Desktop: horizontal scroll / Mobile: vertical stack */}
        <div
          ref={scrollRef}
          className="flex flex-col md:flex-row gap-4 md:gap-6 md:overflow-x-auto md:pb-4 md:-mx-4 md:px-4 scrollbar-hide"
        >
          {speakers.map((speaker, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-30px" }}
              transition={{ delay: i * 0.1, duration: 0.5 }}
              whileHover={{ y: -4 }}
              className="
                flex-shrink-0 w-full md:w-[280px]
                rounded-lg border border-[var(--line-subtle)]
                bg-[var(--midnight-surface)]
                p-6
                transition-colors duration-200
                hover:bg-[var(--midnight-elevated)]
                group
              "
            >
              {/* Placeholder avatar */}
              <div
                className="w-full aspect-[4/3] rounded-md mb-5 flex items-center justify-center"
                style={{
                  background: `linear-gradient(135deg, var(--midnight-elevated) 0%, ${speaker.color}22 100%)`,
                }}
              >
                <svg
                  width="48"
                  height="48"
                  viewBox="0 0 48 48"
                  fill="none"
                  className="opacity-30"
                >
                  <circle cx="24" cy="18" r="10" stroke={speaker.color} strokeWidth="1.5" />
                  <path
                    d="M8 44c0-8.837 7.163-16 16-16s16 7.163 16 16"
                    stroke={speaker.color}
                    strokeWidth="1.5"
                  />
                </svg>
              </div>

              <p
                className="font-[family-name:var(--font-montserrat)] font-bold text-lg"
                style={{ color: speaker.color }}
              >
                {speaker.name}
              </p>
              <p className="text-[var(--text-secondary)] text-sm mt-0.5">
                {speaker.nameJa}
              </p>
              <p className="text-[var(--text-accent)] text-xs mt-2 font-[family-name:var(--font-montserrat)] tracking-wider uppercase">
                {speaker.title}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
