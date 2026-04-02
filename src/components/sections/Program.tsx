"use client";

import { motion } from "framer-motion";
import SectionLabel from "../ui/SectionLabel";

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
  panel: { color: "var(--text-accent)", bg: "rgba(196,160,212,0.08)" },
  lightning: { color: "var(--brand-yellow)", bg: "rgba(243,210,53,0.08)" },
  ceremony: { color: "var(--text-primary)", bg: "rgba(240,240,245,0.05)" },
  break: { color: "var(--text-secondary)", bg: "transparent" },
  party: { color: "var(--accent-secondary)", bg: "rgba(210,35,134,0.08)" },
};

export default function Program() {
  return (
    <section id="program" className="relative z-10 section-padding">
      <div className="max-w-6xl mx-auto">
        <SectionLabel number="05" label="Program" />

        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="font-[family-name:var(--font-montserrat)] font-extrabold text-3xl md:text-5xl mb-2 tracking-tight"
        >
          Constellations
          <br />
          <span className="bg-clip-text text-transparent" style={{ backgroundImage: "var(--accent-gradient)" }}>
            Forming
          </span>
        </motion.h2>
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.15 }}
          className="text-[var(--text-secondary)] text-sm mb-14 md:mb-20"
        >
          星座が、描かれる
        </motion.p>

        <div className="grid md:grid-cols-2 gap-10 md:gap-16">
          {schedule.map((day, di) => (
            <motion.div
              key={di}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: di * 0.15, duration: 0.6 }}
            >
              {/* Day header */}
              <div className="flex items-baseline gap-4 mb-6">
                <h3 className="font-[family-name:var(--font-montserrat)] font-extrabold text-xl text-[var(--text-primary)]">
                  {day.day}
                </h3>
                <span className="font-[family-name:var(--font-space-mono)] text-[11px] text-[var(--text-secondary)] tracking-[0.15em]">
                  {day.date}
                </span>
              </div>

              <div className="hr-line mb-6" />

              {/* Sessions */}
              <div className="space-y-1">
                {day.sessions.map((session, si) => {
                  const style = typeStyles[session.type];
                  return (
                    <motion.div
                      key={si}
                      initial={{ opacity: 0, x: -10 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: 0.05 * si, duration: 0.3 }}
                      className="flex items-center gap-4 py-3 px-4 -mx-4 rounded-md hover:bg-[var(--midnight-surface)] transition-colors group"
                    >
                      <span className="font-[family-name:var(--font-space-mono)] text-[11px] text-[var(--text-secondary)] w-10 flex-shrink-0 tabular-nums">
                        {session.time}
                      </span>

                      {/* Dot */}
                      <div
                        className="w-1.5 h-1.5 rounded-full flex-shrink-0 opacity-50 group-hover:opacity-100 transition-opacity"
                        style={{ background: style.color }}
                      />

                      <p className="text-[var(--text-primary)] text-sm flex-1">
                        {session.title}
                      </p>

                      <span
                        className="text-[9px] tracking-[0.15em] uppercase font-[family-name:var(--font-montserrat)] px-2 py-0.5 rounded-sm flex-shrink-0 hidden sm:block"
                        style={{
                          color: style.color,
                          background: style.bg,
                        }}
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
