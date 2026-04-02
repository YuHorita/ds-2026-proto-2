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
        { value: timeLeft.days, label: "DAYS" },
        { value: timeLeft.hours, label: "HRS" },
        { value: timeLeft.mins, label: "MIN" },
      ].map(({ value, label }) => (
        <div key={label} className="text-center">
          <span className="text-3xl md:text-4xl font-bold text-[var(--text-primary)]">
            {String(value).padStart(2, "0")}
          </span>
          <span className="block text-[10px] text-[var(--text-secondary)] tracking-[0.2em] mt-1">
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
    sub: "Shibuya, Tokyo",
    copy: null,
    span: "col-span-2 row-span-2",
    accent: true,
  },
  {
    title: "1,500+",
    sub: "Participants",
    copy: "Dots connecting",
    copySub: "集まる点、生まれる線",
    span: "col-span-1 row-span-1",
    accent: false,
  },
  {
    title: "50+",
    sub: "Sessions",
    copy: "Constellations forming",
    copySub: "星座が、描かれる",
    span: "col-span-1 row-span-1",
    accent: false,
  },
  {
    title: "30+",
    sub: "Speakers",
    copy: "Your north stars",
    copySub: "あなたの道標",
    span: "col-span-1 row-span-1",
    accent: false,
  },
  {
    title: "2",
    sub: "Days",
    copy: "Of inspiration",
    copySub: "インスピレーションの日々",
    span: "col-span-1 row-span-1",
    accent: false,
  },
];

export default function Numbers() {
  return (
    <section id="numbers" className="relative z-10 section-padding">
      <div className="max-w-6xl mx-auto">
        <SectionLabel number="03" label="Numbers" />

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
                  font-[family-name:var(--font-montserrat)] text-[var(--text-secondary)]
                  ${card.accent ? "text-base md:text-lg" : "text-xs md:text-sm"}
                  tracking-wider uppercase
                `}
              >
                {card.sub}
              </span>
              {card.copy && (
                <span className="block mt-3 text-[var(--text-accent)] text-xs font-[family-name:var(--font-montserrat)] italic tracking-wide">
                  {card.copy}
                </span>
              )}
              {card.copySub && (
                <span className="block mt-1 text-[var(--text-secondary)] text-xs">
                  {card.copySub}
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

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="text-center"
        >
          <CTAButton>Claim Your Dot</CTAButton>
          <p className="mt-3 text-[var(--text-secondary)] text-xs">
            あなたの点を、ここに
          </p>
        </motion.div>
      </div>
    </section>
  );
}
