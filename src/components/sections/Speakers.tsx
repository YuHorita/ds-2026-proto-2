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
    num: "01",
  },
  {
    name: "Coming Soon",
    nameJa: "近日発表",
    title: "Design Systems",
    color: "var(--accent-primary)",
    num: "02",
  },
  {
    name: "Coming Soon",
    nameJa: "近日発表",
    title: "UX Research",
    color: "var(--brand-cyan)",
    num: "03",
  },
  {
    name: "Coming Soon",
    nameJa: "近日発表",
    title: "Product Design",
    color: "var(--brand-neonblue)",
    num: "04",
  },
  {
    name: "Coming Soon",
    nameJa: "近日発表",
    title: "Creative Direction",
    color: "var(--accent-secondary)",
    num: "05",
  },
  {
    name: "Coming Soon",
    nameJa: "近日発表",
    title: "AI & Design",
    color: "var(--accent-primary)",
    num: "06",
  },
];

export default function Speakers() {
  const scrollRef = useRef<HTMLDivElement>(null);

  return (
    <section id="speakers" className="relative z-10 section-padding">
      <div className="max-w-7xl mx-auto">
        <SectionLabel number="04" label="Speakers" />

        <div className="flex flex-col md:flex-row md:items-end md:justify-between mb-12 md:mb-16">
          <div>
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="font-[family-name:var(--font-montserrat)] font-extrabold text-3xl md:text-5xl tracking-tight leading-[0.95]"
            >
              Your North
              <br />
              <span className="bg-clip-text text-transparent" style={{ backgroundImage: "var(--accent-gradient)" }}>
                Stars
              </span>
            </motion.h2>
            <motion.p
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.15 }}
              className="text-[var(--text-secondary)] text-sm mt-3"
            >
              あなたの道標
            </motion.p>
          </div>
          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3 }}
            className="font-[family-name:var(--font-space-mono)] text-[var(--text-secondary)] text-xs tracking-[0.15em] mt-4 md:mt-0"
          >
            30+ SPEAKERS
          </motion.p>
        </div>

        {/* Horizontal scroll on desktop, vertical stack on mobile */}
        <div
          ref={scrollRef}
          className="flex flex-col md:flex-row gap-4 md:gap-5 md:overflow-x-auto md:pb-4 md:-mx-4 md:px-4 scrollbar-hide"
        >
          {speakers.map((speaker, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-30px" }}
              transition={{ delay: i * 0.08, duration: 0.5 }}
              className="flex-shrink-0 w-full md:w-[260px] lg:w-[280px] group"
            >
              <div className="border border-[var(--line-subtle)] rounded-lg bg-[var(--midnight-surface)] hover:bg-[var(--midnight-elevated)] transition-colors duration-200 overflow-hidden">
                {/* Image placeholder with number overlay */}
                <div
                  className="relative aspect-[4/3] flex items-center justify-center overflow-hidden"
                  style={{
                    background: `linear-gradient(160deg, var(--midnight-elevated) 0%, ${speaker.color}15 100%)`,
                  }}
                >
                  {/* Geometric placeholder */}
                  <svg
                    width="56"
                    height="56"
                    viewBox="0 0 56 56"
                    fill="none"
                    className="opacity-20"
                  >
                    <circle cx="28" cy="20" r="11" stroke={speaker.color} strokeWidth="1" />
                    <path
                      d="M10 52c0-9.941 8.059-18 18-18s18 8.059 18 18"
                      stroke={speaker.color}
                      strokeWidth="1"
                    />
                  </svg>

                  {/* Number */}
                  <span
                    className="absolute top-3 left-4 font-[family-name:var(--font-space-mono)] text-[10px] tracking-[0.2em] opacity-40"
                    style={{ color: speaker.color }}
                  >
                    {speaker.num}
                  </span>

                  {/* Accent line at bottom */}
                  <div
                    className="absolute bottom-0 left-0 right-0 h-px opacity-30 group-hover:opacity-60 transition-opacity duration-300"
                    style={{ background: speaker.color }}
                  />
                </div>

                {/* Info */}
                <div className="p-5">
                  <p
                    className="font-[family-name:var(--font-montserrat)] font-bold text-base"
                    style={{ color: speaker.color }}
                  >
                    {speaker.name}
                  </p>
                  <p className="text-[var(--text-secondary)] text-xs mt-0.5">
                    {speaker.nameJa}
                  </p>
                  <p className="text-[var(--text-accent)] text-[10px] mt-3 font-[family-name:var(--font-montserrat)] tracking-[0.15em] uppercase">
                    {speaker.title}
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
