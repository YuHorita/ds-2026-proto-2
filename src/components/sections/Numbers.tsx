"use client";

import { motion } from "framer-motion";
import { useState, useEffect } from "react";
import SectionLabel from "../ui/SectionLabel";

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
    <div className="flex gap-8 font-[family-name:var(--font-space-mono)]">
      {[
        { value: timeLeft.days, label: "DAYS" },
        { value: timeLeft.hours, label: "HRS" },
        { value: timeLeft.mins, label: "MIN" },
      ].map(({ value, label }) => (
        <div key={label} className="text-center">
          <span className="text-3xl md:text-5xl font-bold text-[var(--text-primary)] tabular-nums">
            {String(value).padStart(3, "0")}
          </span>
          <span className="block text-[9px] text-[var(--text-secondary)] tracking-[0.25em] mt-2">
            {label}
          </span>
        </div>
      ))}
    </div>
  );
}

export default function Numbers() {
  return (
    <section id="numbers" className="relative z-10 section-padding">
      <div className="max-w-7xl mx-auto">
        <SectionLabel number="03" label="Numbers" />

        {/* Primary: Date + Countdown — full width, dominant */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-50px" }}
          transition={{ duration: 0.7 }}
          className="border border-[var(--line-subtle)] rounded-lg bg-[var(--midnight-surface)] p-8 md:p-12 lg:p-16 mb-4"
        >
          <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-8">
            <div>
              <p className="font-[family-name:var(--font-space-mono)] text-[var(--text-primary)] font-bold tracking-[-0.02em] leading-none" style={{ fontSize: "clamp(2.5rem, 6vw, 5rem)" }}>
                2026.11.14–15
              </p>
              <p className="font-[family-name:var(--font-montserrat)] text-[var(--text-secondary)] text-sm md:text-base tracking-[0.1em] mt-3">
                Shibuya, Tokyo
              </p>
            </div>
            <Countdown />
          </div>
        </motion.div>

        {/* Secondary: Stats grid — 4 equal cards */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 md:gap-4">
          {[
            { value: "1,500+", label: "Participants", copy: "Dots connecting", copySub: "集まる点、生まれる線" },
            { value: "50+", label: "Sessions", copy: "Constellations forming", copySub: "星座が、描かれる" },
            { value: "30+", label: "Speakers", copy: "Your north stars", copySub: "あなたの道標" },
            { value: "2", label: "Days", copy: "Of inspiration", copySub: "インスピレーションの日々" },
          ].map((card, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-30px" }}
              transition={{ delay: 0.1 + i * 0.08, duration: 0.5 }}
              whileHover={{ y: -2, transition: { duration: 0.2 } }}
              className="border border-[var(--line-subtle)] rounded-lg bg-[var(--midnight-surface)] p-6 md:p-8 hover:bg-[var(--midnight-elevated)] transition-colors duration-200 group"
            >
              <span className="font-[family-name:var(--font-space-mono)] font-bold text-2xl md:text-3xl text-[var(--text-primary)] block tabular-nums">
                {card.value}
              </span>
              <span className="font-[family-name:var(--font-montserrat)] text-[var(--text-secondary)] text-xs tracking-[0.15em] uppercase mt-1 block">
                {card.label}
              </span>
              <div className="h-px bg-[var(--line-subtle)] my-4 group-hover:bg-[var(--line-active)] transition-colors duration-300" />
              <span className="font-[family-name:var(--font-montserrat)] text-[var(--text-accent)] text-[11px] italic tracking-wide block">
                {card.copy}
              </span>
              <span className="text-[var(--text-secondary)] text-[11px] mt-1 block opacity-70">
                {card.copySub}
              </span>
            </motion.div>
          ))}
        </div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.4 }}
          className="mt-12 flex flex-col items-center"
        >
          <motion.a
            href="#tickets"
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.97 }}
            className="cta-gradient inline-flex items-center justify-center rounded-full font-[family-name:var(--font-montserrat)] font-bold text-white text-sm tracking-wider px-8 py-3.5"
          >
            Claim Your Dot
          </motion.a>
          <p className="mt-3 text-[var(--text-secondary)] text-xs">
            あなたの点を、ここに
          </p>
        </motion.div>
      </div>
    </section>
  );
}
