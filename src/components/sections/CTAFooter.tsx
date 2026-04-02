"use client";

import { motion } from "framer-motion";

const ticketTiers = [
  {
    name: "Early Bird",
    price: "Coming Soon",
    desc: "早割チケット",
    highlight: true,
  },
  {
    name: "Regular",
    price: "Coming Soon",
    desc: "一般チケット",
    highlight: false,
  },
  {
    name: "Student",
    price: "Coming Soon",
    desc: "学生チケット",
    highlight: false,
  },
];

const footerLinks = [
  { label: "About Designship", href: "#manifesto" },
  { label: "Speakers", href: "#speakers" },
  { label: "Program", href: "#program" },
  { label: "Sponsors", href: "#sponsors" },
];

const socialLinks = [
  { label: "Twitter / X", href: "#" },
  { label: "Instagram", href: "#" },
  { label: "Note", href: "#" },
];

export default function CTAFooter() {
  return (
    <section id="tickets" className="relative z-10">
      {/* === CTA Section === */}
      <div className="section-padding">
        <div className="max-w-6xl mx-auto">
          {/* Label */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="flex items-center gap-3 mb-16 md:mb-20"
          >
            <span className="font-[family-name:var(--font-space-mono)] text-[var(--text-accent)] text-sm tracking-wider">
              [08]
            </span>
            <div className="h-px w-8 bg-[var(--line-active)]" />
            <span className="font-[family-name:var(--font-montserrat)] text-[var(--text-secondary)] text-[10px] tracking-[0.25em] uppercase">
              Tickets
            </span>
          </motion.div>

          {/* Headline */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="mb-14 md:mb-20"
          >
            <h2
              className="font-[family-name:var(--font-montserrat)] font-extrabold tracking-[-0.02em] leading-[0.9]"
              style={{ fontSize: "var(--text-hero)" }}
            >
              <span className="text-[var(--text-primary)]">Claim </span>
              <span className="bg-clip-text text-transparent" style={{ backgroundImage: "var(--accent-gradient)" }}>
                Your Dot
              </span>
            </h2>
            <p className="text-[var(--text-secondary)] text-base md:text-lg mt-4">
              あなたの点を、ここに
            </p>
          </motion.div>

          {/* Ticket tiers */}
          <div className="grid md:grid-cols-3 gap-4 md:gap-5 mb-14">
            {ticketTiers.map((tier, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08, duration: 0.5 }}
                whileHover={{ y: -3, transition: { duration: 0.2 } }}
                className={`
                  rounded-lg border p-6 md:p-8
                  transition-colors duration-200
                  ${
                    tier.highlight
                      ? "border-[var(--accent-primary)] bg-[var(--midnight-surface)] hover:bg-[var(--midnight-elevated)]"
                      : "border-[var(--line-subtle)] bg-[var(--midnight-surface)] hover:bg-[var(--midnight-elevated)]"
                  }
                `}
              >
                {tier.highlight && (
                  <span className="inline-block text-[9px] font-[family-name:var(--font-space-mono)] tracking-[0.25em] uppercase text-[var(--brand-yellow)] mb-3">
                    RECOMMENDED
                  </span>
                )}
                <h3 className="font-[family-name:var(--font-montserrat)] font-bold text-lg text-[var(--text-primary)]">
                  {tier.name}
                </h3>
                <p className="font-[family-name:var(--font-space-mono)] text-2xl md:text-3xl text-[var(--text-primary)] mt-3 font-bold">
                  {tier.price}
                </p>
                <p className="text-[var(--text-secondary)] text-sm mt-2">
                  {tier.desc}
                </p>
              </motion.div>
            ))}
          </div>

          {/* CTA Button */}
          <div className="flex flex-col items-center">
            <motion.a
              href="#"
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              className="cta-gradient inline-flex items-center justify-center rounded-full font-[family-name:var(--font-montserrat)] font-bold text-white text-lg tracking-wider px-12 py-4"
            >
              Get Tickets
            </motion.a>
          </div>
        </div>
      </div>

      {/* === Footer === */}
      <footer className="border-t border-[var(--line-subtle)] mt-24">
        <div className="max-w-6xl mx-auto px-6 md:px-8 py-14 md:py-20">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-10 md:gap-8 mb-14">
            {/* Logo / Identity */}
            <div className="col-span-2 md:col-span-1">
              <p className="font-[family-name:var(--font-montserrat)] font-extrabold text-lg tracking-[0.1em] text-[var(--text-primary)] mb-2">
                DESIGNSHIP
              </p>
              <p className="font-[family-name:var(--font-space-mono)] text-[var(--text-secondary)] text-[11px] tracking-[0.15em]">
                2026.11.14–15
              </p>
              <p className="text-[var(--text-secondary)] text-xs mt-1">
                Shibuya, Tokyo
              </p>
            </div>

            {/* Navigate */}
            <div>
              <p className="font-[family-name:var(--font-space-mono)] text-[var(--text-secondary)] text-[10px] tracking-[0.25em] uppercase mb-5">
                Navigate
              </p>
              <ul className="space-y-2.5">
                {footerLinks.map((link) => (
                  <li key={link.label}>
                    <a
                      href={link.href}
                      className="text-[var(--text-secondary)] text-sm hover:text-[var(--text-primary)] transition-colors"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Connect */}
            <div>
              <p className="font-[family-name:var(--font-space-mono)] text-[var(--text-secondary)] text-[10px] tracking-[0.25em] uppercase mb-5">
                Connect
              </p>
              <ul className="space-y-2.5">
                {socialLinks.map((link) => (
                  <li key={link.label}>
                    <a
                      href={link.href}
                      className="text-[var(--text-secondary)] text-sm hover:text-[var(--text-primary)] transition-colors"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Newsletter */}
            <div>
              <p className="font-[family-name:var(--font-space-mono)] text-[var(--text-secondary)] text-[10px] tracking-[0.25em] uppercase mb-5">
                Newsletter
              </p>
              <p className="text-[var(--text-secondary)] text-sm mb-4">
                最新情報をお届け
              </p>
              <div className="flex">
                <input
                  type="email"
                  placeholder="email@example.com"
                  className="flex-1 bg-[var(--midnight-surface)] border border-[var(--line-subtle)] rounded-l-md px-3 py-2.5 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-secondary)]/50 focus:outline-none focus:border-[var(--accent-primary)] transition-colors"
                  aria-label="Email address for newsletter"
                />
                <button className="cta-gradient px-4 py-2.5 rounded-r-md text-sm font-[family-name:var(--font-montserrat)] font-bold text-white">
                  &#8594;
                </button>
              </div>
            </div>
          </div>

          {/* Bottom */}
          <div className="hr-line mb-6" />
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <p className="text-[var(--text-secondary)] text-xs">
              &copy; 2026 Designship. All rights reserved.
            </p>
            <p className="font-[family-name:var(--font-montserrat)] text-[var(--text-secondary)] text-[10px] tracking-[0.2em]">
              Connect the Dots, Create the Constellation
            </p>
          </div>
        </div>
      </footer>
    </section>
  );
}
