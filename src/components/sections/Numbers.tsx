"use client";

import { motion } from "framer-motion";
import { useState, useEffect } from "react";
import SectionLabel from "../ui/SectionLabel";
import CTAButton from "../ui/CTAButton";

function Countdown() {
  const [timeLeft, setTimeLeft] = useState({ days: 0, hours: 0, mins: 0 });

  useEffect(() => {
    const target = new Date("2026-11-14T09:00:00+09:00").getTime();
    const update = () => {
      const now = Date.now();
      const diff = Math.max(0, target - now);
      setTimeLeft({
        days: Math.floor(diff / 86400000),
        hours: Math.floor((diff % 86400000) / 3600000),
        mins: Math.floor((diff % 3600000) / 60000),
      });
    };
    update();
    const interval = setInterval(update, 60000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="flex gap-6 font-[family-name:var(--font-space-mono)]">
      {[
        { value: timeLeft.days, label: "日" },
        { value: timeLeft.hours, label: "時間" },
        { value: timeLeft.mins, label: "分" },
      ].map(({ value, label }) => (
        <div key={label} className="text-center">
          <span className="text-3xl md:text-4xl font-bold text-[var(--text-primary)]">
            {String(value).padStart(2, "0")}
          </span>
          <span className="block text-[11px] text-[var(--text-secondary)] tracking-wide mt-1">
            {label}
          </span>
        </div>
      ))}
    </div>
  );
}

const bentoCards = [
  {
    title: "2026.11.14–15",
    sub: "渋谷、東京",
    copy: null,
    copySub: null,
    span: "col-span-2 row-span-2",
    accent: true,
  },
  {
    title: "1,500+",
    sub: "参加者",
    copy: "全国から集まるデザイナー",
    copySub: null,
    span: "col-span-1 row-span-1",
    accent: false,
  },
  {
    title: "50+",
    sub: "セッション",
    copy: "学び、語り、つながる場",
    copySub: null,
    span: "col-span-1 row-span-1",
    accent: false,
  },
  {
    title: "30+",
    sub: "登壇者",
    copy: "第一線で活躍する実践者たち",
    copySub: null,
    span: "col-span-1 row-span-1",
    accent: false,
  },
  {
    title: "2",
    sub: "日間",
    copy: "年に一度の祭典",
    copySub: null,
    span: "col-span-1 row-span-1",
    accent: false,
  },
];

export default function Numbers() {
  return (
    <section id="numbers" className="relative z-10 section-padding">
      <div className="max-w-6xl mx-auto">
        <SectionLabel number="03" label="概要" />

        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 md:gap-4 mb-12">
          {bentoCards.map((card, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ delay: i * 0.1, duration: 0.5 }}
              whileHover={{ y: -2 }}
              className={`
                ${card.span}
                rounded-lg border border-[var(--line-subtle)]
                bg-[var(--midnight-surface)]
                p-6 md:p-8
                transition-colors duration-200
                hover:bg-[var(--midnight-elevated)]
                flex flex-col justify-center
                ${card.accent ? "items-center text-center" : ""}
              `}
            >
              <span
                className={`
                  font-[family-name:var(--font-space-mono)] font-bold block
                  ${card.accent ? "text-4xl md:text-6xl" : "text-2xl md:text-4xl"}
                  text-[var(--text-primary)] mb-1
                `}
              >
                {card.title}
              </span>
              <span
                className={`
                  text-[var(--text-secondary)]
                  ${card.accent ? "text-base md:text-lg" : "text-xs md:text-sm"}
                  tracking-wider
                `}
              >
                {card.sub}
              </span>
              {card.copy && (
                <span
                  className="block mt-3 text-xs tracking-wide"
                  style={{ color: "var(--accent-warm-light)" }}
                >
                  {card.copy}
                </span>
              )}
              {card.accent && (
                <div className="mt-6">
                  <Countdown />
                </div>
              )}
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="text-center"
        >
          <CTAButton>チケットを見る</CTAButton>
        </motion.div>
      </div>
    </section>
  );
}
