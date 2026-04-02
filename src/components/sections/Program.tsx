"use client";

import { motion } from "framer-motion";

const schedule = [
  {
    day: "Day 1",
    date: "2026.11.14 SAT",
    sessions: [
      { time: "09:00", title: "Opening Ceremony", type: "ceremony" },
      { time: "09:30", title: "Keynote Session", type: "keynote" },
      { time: "11:00", title: "Design Systems at Scale", type: "talk" },
      { time: "12:00", title: "Lunch Break & Networking", type: "break" },
      { time: "13:30", title: "Workshop Track A / B / C", type: "workshop" },
      { time: "15:30", title: "Panel: Future of Design", type: "panel" },
      { time: "17:00", title: "Lightning Talks", type: "lightning" },
      { time: "18:30", title: "Networking Party", type: "party" },
    ],
  },
  {
    day: "Day 2",
    date: "2026.11.15 SUN",
    sessions: [
      { time: "09:30", title: "Morning Keynote", type: "keynote" },
      { time: "11:00", title: "AI & Design Collaboration", type: "talk" },
      { time: "12:00", title: "Lunch Break", type: "break" },
      { time: "13:30", title: "Workshop Track D / E / F", type: "workshop" },
      { time: "15:30", title: "Fireside Chat", type: "panel" },
      { time: "17:00", title: "Closing Keynote", type: "keynote" },
      { time: "18:00", title: "Closing Ceremony", type: "ceremony" },
    ],
  },
];

const typeStyles: Record<string, { color: string; bg: string }> = {
  keynote: { color: "var(--accent-secondary)", bg: "rgba(210,35,134,0.08)" },
  talk: { color: "var(--accent-primary)", bg: "rgba(135,61,147,0.08)" },
  workshop: { color: "var(--brand-cyan)", bg: "rgba(95,128,192,0.08)" },
  panel: { color: "var(--text-accent)", bg: "rgba(196,160,212,0.06)" },
  lightning: { color: "var(--brand-yellow)", bg: "rgba(243,210,53,0.06)" },
  ceremony: { color: "var(--text-primary)", bg: "rgba(240,240,245,0.04)" },
  break: { color: "var(--text-secondary)", bg: "transparent" },
  party: { color: "var(--accent-secondary)", bg: "rgba(210,35,134,0.06)" },
};

export default function Program() {
  return (
    <section id="program" className="relative z-10 section-padding">
      <div className="max-w-6xl mx-auto">
        {/* Section label */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="flex items-center gap-3 mb-12"
        >
          <span className="mono-label">[05]</span>
          <div className="h-px w-8 bg-[var(--line-active)]" />
          <span className="font-[family-name:var(--font-montserrat)] text-[var(--text-secondary)] text-xs tracking-[0.2em] uppercase">
            Program
          </span>
        </motion.div>

        {/* Heading */}
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="font-[family-name:var(--font-montserrat)] font-extrabold tracking-tight leading-none mb-3"
          style={{ fontSize: "clamp(2rem, 5vw, 4rem)" }}
        >
          Constellations
          <br />
          <span
            className="bg-clip-text text-transparent"
            style={{ backgroundImage: "var(--accent-gradient)" }}
          >
            Forming.
          </span>
        </motion.h2>
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
          className="text-[var(--text-secondary)] text-sm mb-16"
        >
          星座が、描かれる
        </motion.p>

        {/* Two-day grid */}
        <div className="grid md:grid-cols-2 gap-12 md:gap-16">
          {schedule.map((day, di) => (
            <motion.div
              key={di}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: di * 0.15, duration: 0.5 }}
            >
              {/* Day header */}
              <div className="flex items-baseline gap-4 mb-8 border-b border-[var(--line-subtle)] pb-4">
                <h3 className="font-[family-name:var(--font-montserrat)] font-bold text-2xl text-[var(--text-primary)]">
                  {day.day}
                </h3>
                <p className="font-[family-name:var(--font-space-mono)] text-xs text-[var(--text-secondary)] tracking-wider">
                  {day.date}
                </p>
              </div>

              {/* Sessions list */}
              <div className="space-y-1">
                {day.sessions.map((session, si) => {
                  const style = typeStyles[session.type] || typeStyles.break;
                  return (
                    <motion.div
                      key={si}
                      initial={{ opacity: 0, x: -10 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: si * 0.04, duration: 0.3 }}
                      className="flex items-center gap-4 py-3 px-4 rounded-md transition-colors hover:bg-[var(--midnight-surface)] group"
                    >
                      {/* Time */}
                      <span className="font-[family-name:var(--font-space-mono)] text-xs text-[var(--text-secondary)] w-11 flex-shrink-0 tabular-nums">
                        {session.time}
                      </span>

                      {/* Type indicator dot */}
                      <span
                        className="w-1.5 h-1.5 rounded-full flex-shrink-0"
                        style={{ backgroundColor: style.color }}
                      />

                      {/* Title */}
                      <span className="text-[var(--text-primary)] text-sm flex-1">
                        {session.title}
                      </span>

                      {/* Type badge */}
                      <span
                        className="text-[10px] tracking-[0.12em] uppercase font-[family-name:var(--font-montserrat)] px-2 py-0.5 rounded-sm flex-shrink-0 hidden md:inline-block"
                        style={{ color: style.color, backgroundColor: style.bg }}
                      >
                        {session.type}
                      </span>
                    </motion.div>
                  );
                })}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
