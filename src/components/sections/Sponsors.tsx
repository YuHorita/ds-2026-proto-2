"use client";

import { motion } from "framer-motion";
import SectionLabel from "../ui/SectionLabel";

const sponsorTiers = [
  {
    tier: "Platinum",
    sponsors: ["Sponsor A", "Sponsor B"],
    cols: "grid-cols-1 md:grid-cols-2",
    cardH: "h-32 md:h-40",
    textSize: "text-xl md:text-2xl",
  },
  {
    tier: "Gold",
    sponsors: ["Sponsor C", "Sponsor D", "Sponsor E"],
    cols: "grid-cols-2 md:grid-cols-3",
    cardH: "h-24 md:h-32",
    textSize: "text-lg md:text-xl",
  },
  {
    tier: "Silver",
    sponsors: ["Sponsor F", "Sponsor G", "Sponsor H", "Sponsor I"],
    cols: "grid-cols-2 md:grid-cols-4",
    cardH: "h-20 md:h-24",
    textSize: "text-base",
  },
];

export default function Sponsors() {
  return (
    <section id="sponsors" className="relative z-10 section-padding">
      <div className="max-w-6xl mx-auto">
        <SectionLabel number="07" label="Sponsors" />

        <div className="flex flex-col md:flex-row md:items-end md:justify-between mb-14 md:mb-20">
          <div>
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="font-[family-name:var(--font-montserrat)] font-extrabold text-3xl md:text-5xl tracking-tight"
            >
              Supported
              <br />
              <span className="bg-clip-text text-transparent" style={{ backgroundImage: "var(--accent-gradient)" }}>
                By
              </span>
            </motion.h2>
            <motion.p
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.15 }}
              className="text-[var(--text-secondary)] text-sm mt-3"
            >
              この星座を支える企業
            </motion.p>
          </div>

          <motion.a
            href="#"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3 }}
            className="font-[family-name:var(--font-montserrat)] text-[var(--text-accent)] text-xs tracking-[0.15em] hover:text-[var(--accent-primary)] transition-colors mt-4 md:mt-0 inline-flex items-center gap-2"
          >
            BECOME A SPONSOR
            <span className="text-base">&#8594;</span>
          </motion.a>
        </div>

        <div className="space-y-8">
          {sponsorTiers.map((tier, ti) => (
            <motion.div
              key={ti}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: ti * 0.1, duration: 0.5 }}
            >
              <p className="font-[family-name:var(--font-space-mono)] text-[var(--text-secondary)] text-[10px] tracking-[0.25em] uppercase mb-3">
                {tier.tier}
              </p>

              <div className={`grid ${tier.cols} gap-3`}>
                {tier.sponsors.map((sponsor, si) => (
                  <motion.div
                    key={si}
                    whileHover={{ y: -2, transition: { duration: 0.2 } }}
                    className={`
                      ${tier.cardH}
                      rounded-lg border border-[var(--line-subtle)]
                      bg-[var(--midnight-surface)]
                      flex items-center justify-center
                      grayscale hover:grayscale-0
                      hover:bg-[var(--midnight-elevated)]
                      transition-all duration-300
                      group cursor-pointer
                    `}
                  >
                    <span
                      className={`
                        font-[family-name:var(--font-montserrat)] font-bold
                        ${tier.textSize}
                        text-[var(--text-secondary)]
                        group-hover:text-[var(--text-primary)]
                        transition-colors duration-300
                      `}
                    >
                      {sponsor}
                    </span>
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
