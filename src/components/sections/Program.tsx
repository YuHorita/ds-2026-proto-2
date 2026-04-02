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

const typeColors: Record<string, string> = {
  keynote: "var(--accent-secondary)",
  talk: "var(--accent-primary)",
  workshop: "var(--brand-cyan)",
  panel: "var(--text-accent)",
  lightning: "var(--brand-yellow)",
  ceremony: "var(--text-primary)",
  break: "var(--text-secondary)",
  party: "var(--accent-secondary)",
};

export default function Program() {
  return (
    <section id="program" className="relative z-10 section-padding">
      <div className="max-w-5xl mx-auto">
        <SectionLabel number="05" label="Program" />

        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="font-[family-name:var(--font-montserrat)] font-extrabold text-2xl md:text-4xl mb-2 tracking-tight"
        >
          Constellations Forming
        </motion.h2>
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
          className="text-[var(--text-secondary)] mb-12"
        >
          星座が、描かれる
        </motion.p>

        <div className="grid md:grid-cols-2 gap-8 md:gap-12">
          {schedule.map((day, di) => (
            <motion.div
              key={di}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: di * 0.2, duration: 0.5 }}
            >
              <div className="mb-6">
                <h3 className="font-[family-name:var(--font-montserrat)] font-bold text-xl text-[var(--text-primary)]">
                  {day.day}
                </h3>
                <p className="font-[family-name:var(--font-space-mono)] text-sm text-[var(--text-secondary)] tracking-wider">
                  {day.date}
                </p>
              </div>

              <div className="space-y-0 border-l border-[var(--line-subtle)]">
                {day.sessions.map((session, si) => (
                  <motion.div
                    key={si}
                    initial={{ opacity: 0, x: -10 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: si * 0.05, duration: 0.3 }}
                    className="flex items-start gap-4 pl-6 py-3 relative group hover:bg-[var(--midnight-surface)] transition-colors rounded-r-md"
                  >
                    {/* Timeline dot */}
                    <div
                      className="absolute left-0 top-1/2 -translate-x-1/2 -translate-y-1/2 w-2 h-2 rounded-full border border-[var(--line-subtle)] bg-[var(--midnight-void)] group-hover:border-[var(--accent-primary)] transition-colors"
                    />

                    <span className="font-[family-name:var(--font-space-mono)] text-xs text-[var(--text-secondary)] w-12 flex-shrink-0 pt-0.5">
                      {session.time}
                    </span>

                    <div className="flex-1">
                      <p className="text-[var(--text-primary)] text-sm font-medium">
                        {session.title}
                      </p>
                      <span
                        className="inline-block text-[10px] tracking-[0.15em] uppercase mt-1 font-[family-name:var(--font-montserrat)]"
                        style={{ color: typeColors[session.type] }}
                      >
                        {session.type}
                      </span>
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
