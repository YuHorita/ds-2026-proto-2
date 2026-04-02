"use client";

import { motion } from "framer-motion";
import { useState, useEffect } from "react";
import CTAButton from "../ui/CTAButton";

function Countdown() {
  const [timeLeft, setTimeLeft] = useState({ days: 0, hours: 0, mins: 0, secs: 0 });

  useEffect(() => {
    const target = new Date("2026-11-14T09:00:00+09:00").getTime();
    const update = () => {
      const now = Date.now();
      const diff = Math.max(0, target - now);
      setTimeLeft({
        days: Math.floor(diff / 86400000),
        hours: Math.floor((diff % 86400000) / 3600000),
        mins: Math.floor((diff % 3600000) / 60000),
        secs: Math.floor((diff % 60000) / 1000),
      });
    };
    update();
    const interval = setInterval(update, 1000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="flex gap-4 md:gap-6 font-[family-name:var(--font-space-mono)]">
      {[
        { value: timeLeft.days, label: "DAYS" },
        { value: timeLeft.hours, label: "HRS" },
        { value: timeLeft.mins, label: "MIN" },
        { value: timeLeft.secs, label: "SEC" },
      ].map(({ value, label }) => (
        <div key={label} className="text-center">
          <span className="text-2xl md:text-4xl font-bold text-[var(--text-primary)] tabular-nums">
            {String(value).padStart(2, "0")}
          </span>
          <span className="block text-[9px] text-[var(--text-secondary)] tracking-[0.25em] mt-1">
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
        {/* Section label */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="flex items-center gap-3 mb-12"
        >
          <span className="mono-label">[03]</span>
          <div className="h-px w-8 bg-[var(--line-active)]" />
          <span className="font-[family-name:var(--font-montserrat)] text-[var(--text-secondary)] text-xs tracking-[0.2em] uppercase">
            Numbers
          </span>
        </motion.div>

        {/* Bento grid — real asymmetric layout */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 md:gap-4 mb-16">
          {/* Main date card — tall, 2 cols */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="col-span-2 row-span-2 card rounded-lg p-8 md:p-10 flex flex-col justify-between min-h-[280px] md:min-h-[360px]"
          >
            <div>
              <span className="mono-label block mb-4">Event Date</span>
              <p
                className="font-[family-name:var(--font-space-mono)] font-bold text-[var(--text-primary)] leading-none"
                style={{ fontSize: "clamp(2rem, 5vw, 3.5rem)" }}
              >
                2026.
                <br />
                11.14–15
              </p>
              <p className="font-[family-name:var(--font-montserrat)] text-[var(--text-secondary)] text-sm tracking-wider mt-3">
                Shibuya, Tokyo
              </p>
            </div>
            <Countdown />
          </motion.div>

          {/* Participants */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1, duration: 0.5 }}
            className="card rounded-lg p-6 md:p-8 flex flex-col justify-between"
          >
            <span className="font-[family-name:var(--font-space-mono)] font-bold text-3xl md:text-5xl text-[var(--text-primary)] leading-none">
              1,500
              <span className="text-[var(--accent-secondary)] text-lg md:text-2xl">+</span>
            </span>
            <div className="mt-4">
              <p className="font-[family-name:var(--font-montserrat)] text-[var(--text-secondary)] text-xs tracking-wider uppercase">
                Participants
              </p>
              <p className="text-[var(--text-accent)] text-xs mt-1 italic font-[family-name:var(--font-montserrat)]">
                Dots connecting
              </p>
            </div>
          </motion.div>

          {/* Sessions */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.15, duration: 0.5 }}
            className="card rounded-lg p-6 md:p-8 flex flex-col justify-between"
          >
            <span className="font-[family-name:var(--font-space-mono)] font-bold text-3xl md:text-5xl text-[var(--text-primary)] leading-none">
              50
              <span className="text-[var(--accent-primary)] text-lg md:text-2xl">+</span>
            </span>
            <div className="mt-4">
              <p className="font-[family-name:var(--font-montserrat)] text-[var(--text-secondary)] text-xs tracking-wider uppercase">
                Sessions
              </p>
              <p className="text-[var(--text-accent)] text-xs mt-1 italic font-[family-name:var(--font-montserrat)]">
                Constellations forming
              </p>
            </div>
          </motion.div>

          {/* Speakers — wider card */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2, duration: 0.5 }}
            className="card rounded-lg p-6 md:p-8 flex flex-col justify-between"
          >
            <span className="font-[family-name:var(--font-space-mono)] font-bold text-3xl md:text-5xl text-[var(--text-primary)] leading-none">
              30
              <span className="text-[var(--accent-secondary)] text-lg md:text-2xl">+</span>
            </span>
            <div className="mt-4">
              <p className="font-[family-name:var(--font-montserrat)] text-[var(--text-secondary)] text-xs tracking-wider uppercase">
                Speakers
              </p>
              <p className="text-[var(--text-accent)] text-xs mt-1 italic font-[family-name:var(--font-montserrat)]">
                Your north stars
              </p>
            </div>
          </motion.div>

          {/* Days */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.25, duration: 0.5 }}
            className="card rounded-lg p-6 md:p-8 flex flex-col justify-between"
          >
            <span className="font-[family-name:var(--font-space-mono)] font-bold text-3xl md:text-5xl text-[var(--text-primary)] leading-none">
              2
            </span>
            <div className="mt-4">
              <p className="font-[family-name:var(--font-montserrat)] text-[var(--text-secondary)] text-xs tracking-wider uppercase">
                Days
              </p>
              <p className="text-[var(--text-accent)] text-xs mt-1 italic font-[family-name:var(--font-montserrat)]">
                Of inspiration
              </p>
            </div>
          </motion.div>
        </div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3 }}
          className="flex flex-col md:flex-row items-center gap-6"
        >
          <CTAButton>Claim Your Dot</CTAButton>
          <span className="text-[var(--text-secondary)] text-xs">
            あなたの点を、ここに
          </span>
        </motion.div>
      </div>
    </section>
  );
}
