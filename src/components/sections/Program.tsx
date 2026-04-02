"use client";

import { motion } from "framer-motion";
import SectionLabel from "../ui/SectionLabel";

const schedule = [
  {
    day: "1日目",
    date: "2026年11月14日（土）",
    sessions: [
      { time: "09:00", title: "オープニング", type: "ceremony" },
      { time: "09:30", title: "基調講演", type: "keynote" },
      { time: "11:00", title: "デザインシステムの現在地", type: "talk" },
      { time: "12:00", title: "ランチ & ネットワーキング", type: "break" },
      { time: "13:30", title: "ワークショップ A / B / C", type: "workshop" },
      { time: "15:30", title: "パネル：デザインのこれから", type: "panel" },
      { time: "17:00", title: "ライトニングトーク", type: "lightning" },
      { time: "18:30", title: "交流パーティー", type: "party" },
    ],
  },
  {
    day: "2日目",
    date: "2026年11月15日（日）",
    sessions: [
      { time: "09:30", title: "基調講演", type: "keynote" },
      { time: "11:00", title: "AI × デザイン 共創の時代", type: "talk" },
      { time: "12:00", title: "ランチ", type: "break" },
      { time: "13:30", title: "ワークショップ D / E / F", type: "workshop" },
      { time: "15:30", title: "対談セッション", type: "panel" },
      { time: "17:00", title: "クロージング基調講演", type: "keynote" },
      { time: "18:00", title: "クロージング", type: "ceremony" },
    ],
  },
];

const typeLabels: Record<string, { label: string; color: string }> = {
  keynote: { label: "基調講演", color: "var(--accent-secondary)" },
  talk: { label: "トーク", color: "var(--accent-primary)" },
  workshop: { label: "ワークショップ", color: "var(--brand-cyan)" },
  panel: { label: "パネル", color: "var(--text-accent)" },
  lightning: { label: "LT", color: "var(--brand-yellow)" },
  ceremony: { label: "式典", color: "var(--text-primary)" },
  break: { label: "休憩", color: "var(--text-secondary)" },
  party: { label: "交流会", color: "var(--accent-warm)" },
};

export default function Program() {
  return (
    <section id="program" className="relative z-10 section-padding">
      <div className="max-w-5xl mx-auto section-backdrop">
        <SectionLabel number="05" label="プログラム" />

        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="font-bold text-2xl md:text-4xl mb-3 tracking-tight text-[var(--text-primary)]"
        >
          2日間のプログラム
        </motion.h2>
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
          className="text-[var(--text-secondary)] text-sm mb-12"
        >
          学び、語り、つながる。濃密な時間をお届けします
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
                <h3 className="font-bold text-xl text-[var(--text-primary)]">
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
                        className="inline-block text-[10px] tracking-wide mt-1"
                        style={{ color: typeLabels[session.type].color }}
                      >
                        {typeLabels[session.type].label}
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
