"use client";

import { motion } from "framer-motion";

const sponsorTiers = [
  {
    tier: "Platinum",
    sponsors: ["Sponsor A", "Sponsor B"],
    cols: "md:grid-cols-2",
    height: "h-28 md:h-36",
  },
  {
    tier: "Gold",
    sponsors: ["Sponsor C", "Sponsor D", "Sponsor E"],
    cols: "md:grid-cols-3",
    height: "h-24 md:h-28",
  },
  {
    tier: "Silver",
    sponsors: ["Sponsor F", "Sponsor G", "Sponsor H", "Sponsor I"],
    cols: "grid-cols-2 md:grid-cols-4",
    height: "h-20 md:h-24",
  },
];

export default function Sponsors() {
  return (
    <section id="sponsors" className="relative z-10 section-padding">
      <div className="max-w-5xl mx-auto">
        {/* Section label */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="flex items-center gap-3 mb-12"
        >
          <span className="mono-label">[07]</span>
          <div className="h-px w-8 bg-[var(--line-active)]" />
          <span className="font-[family-name:var(--font-montserrat)] text-[var(--text-secondary)] text-xs tracking-[0.2em] uppercase">
            Sponsors
          </span>
        </motion.div>

        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4 mb-16">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="font-[family-name:var(--font-montserrat)] font-extrabold tracking-tight leading-none"
            style={{ fontSize: "clamp(2rem, 5vw, 4rem)" }}
          >
            Supported
            <br />
            <span className="text-[var(--text-secondary)]">By.</span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-[var(--text-secondary)] text-sm"
          >
            この星座を支える企業
          </motion.p>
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
              <p className="mono-label mb-3">{tier.tier}</p>
              <div className={`grid ${tier.cols} gap-3`}>
                {tier.sponsors.map((sponsor, si) => (
                  <div
                    key={si}
                    className={`
                      card rounded-lg ${tier.height}
                      flex items-center justify-center
                      grayscale hover:grayscale-0
                      transition-all duration-300
                      group
                    `}
                  >
                    <span className="font-[family-name:var(--font-montserrat)] font-bold text-[var(--text-secondary)] group-hover:text-[var(--text-primary)] transition-colors text-lg">
                      {sponsor}
                    </span>
                  </div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.4 }}
          className="mt-12"
        >
          <a
            href="#"
            className="inline-flex items-center gap-2 font-[family-name:var(--font-montserrat)] text-[var(--text-accent)] text-sm tracking-wider hover:text-[var(--accent-primary)] transition-colors group"
          >
            Become a Sponsor
            <span className="inline-block transition-transform group-hover:translate-x-1">&rarr;</span>
          </a>
        </motion.div>
      </div>
    </section>
  );
}
