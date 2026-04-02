"use client";

import { motion } from "framer-motion";
import SectionLabel from "../ui/SectionLabel";

const sponsorTiers = [
  {
    tier: "Platinum",
    sponsors: ["Sponsor A", "Sponsor B"],
    size: "text-2xl md:text-3xl",
  },
  {
    tier: "Gold",
    sponsors: ["Sponsor C", "Sponsor D", "Sponsor E"],
    size: "text-xl md:text-2xl",
  },
  {
    tier: "Silver",
    sponsors: ["Sponsor F", "Sponsor G", "Sponsor H", "Sponsor I"],
    size: "text-lg",
  },
];

export default function Sponsors() {
  return (
    <section id="sponsors" className="relative z-10 section-padding">
      <div className="max-w-5xl mx-auto">
        <SectionLabel number="07" label="Sponsors" />

        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="font-[family-name:var(--font-montserrat)] font-extrabold text-2xl md:text-4xl mb-2 tracking-tight"
        >
          Supported By
        </motion.h2>
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
          className="text-[var(--text-secondary)] mb-12"
        >
          この星座を支える企業
        </motion.p>

        <div className="space-y-12">
          {sponsorTiers.map((tier, ti) => (
            <motion.div
              key={ti}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: ti * 0.15, duration: 0.5 }}
            >
              <p className="text-[var(--text-accent)] text-xs font-[family-name:var(--font-montserrat)] tracking-[0.2em] uppercase mb-4">
                {tier.tier}
              </p>
              <div className="flex flex-wrap gap-4 md:gap-6">
                {tier.sponsors.map((sponsor, si) => (
                  <motion.div
                    key={si}
                    whileHover={{ scale: 1.02 }}
                    className="
                      flex-1 min-w-[140px] max-w-[250px]
                      rounded-lg border border-[var(--line-subtle)]
                      bg-[var(--midnight-surface)]
                      p-6 md:p-8
                      flex items-center justify-center
                      grayscale hover:grayscale-0
                      transition-all duration-300
                      hover:bg-[var(--midnight-elevated)]
                      group
                    "
                  >
                    <span
                      className={`
                        font-[family-name:var(--font-montserrat)] font-bold
                        ${tier.size}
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

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.5 }}
          className="mt-12 text-center"
        >
          <a
            href="#"
            className="font-[family-name:var(--font-montserrat)] text-[var(--text-accent)] text-sm tracking-wider hover:text-[var(--accent-primary)] transition-colors"
          >
            Become a Sponsor →
          </a>
        </motion.div>
      </div>
    </section>
  );
}
