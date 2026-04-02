"use client";

import { motion } from "framer-motion";
import CTAButton from "../ui/CTAButton";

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
      {/* CTA Section */}
      <div className="section-padding">
        <div className="max-w-5xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <p className="font-[family-name:var(--font-space-mono)] text-[var(--text-accent)] text-sm tracking-[0.2em] mb-4">
              [08] TICKETS
            </p>

            <h2 className="font-[family-name:var(--font-montserrat)] font-extrabold text-3xl md:text-5xl lg:text-6xl mb-4 tracking-tight">
              <span className="text-[var(--text-primary)]">Claim </span>
              <span
                className="bg-clip-text text-transparent"
                style={{ backgroundImage: "var(--accent-gradient)" }}
              >
                Your Dot
              </span>
            </h2>
            <p className="text-[var(--text-secondary)] text-lg mb-12">
              あなたの点を、ここに
            </p>
          </motion.div>

          {/* Ticket tiers */}
          <div className="grid md:grid-cols-3 gap-4 md:gap-6 mb-12 max-w-3xl mx-auto">
            {ticketTiers.map((tier, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1, duration: 0.5 }}
                className={`
                  rounded-lg border p-6
                  ${
                    tier.highlight
                      ? "border-[var(--accent-primary)] bg-[var(--midnight-surface)]"
                      : "border-[var(--line-subtle)] bg-[var(--midnight-surface)]"
                  }
                `}
              >
                {tier.highlight && (
                  <span className="inline-block text-[10px] font-[family-name:var(--font-montserrat)] tracking-[0.2em] uppercase text-[var(--brand-yellow)] mb-2">
                    Recommended
                  </span>
                )}
                <h3 className="font-[family-name:var(--font-montserrat)] font-bold text-lg text-[var(--text-primary)]">
                  {tier.name}
                </h3>
                <p className="font-[family-name:var(--font-space-mono)] text-2xl text-[var(--text-primary)] mt-2">
                  {tier.price}
                </p>
                <p className="text-[var(--text-secondary)] text-sm mt-2">
                  {tier.desc}
                </p>
              </motion.div>
            ))}
          </div>

          <CTAButton size="large">Get Tickets</CTAButton>
        </div>
      </div>

      {/* Footer */}
      <footer className="border-t border-[var(--line-subtle)] mt-20">
        <div className="max-w-6xl mx-auto px-6 md:px-8 py-12 md:py-16">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-12">
            {/* Logo */}
            <div className="col-span-2 md:col-span-1">
              <p className="font-[family-name:var(--font-montserrat)] font-extrabold text-lg tracking-wider text-[var(--text-primary)] mb-2">
                DESIGNSHIP
              </p>
              <p className="font-[family-name:var(--font-space-mono)] text-[var(--text-secondary)] text-xs tracking-wider">
                2026.11.14–15
              </p>
              <p className="text-[var(--text-secondary)] text-xs mt-1">
                Shibuya, Tokyo
              </p>
            </div>

            {/* Links */}
            <div>
              <p className="font-[family-name:var(--font-montserrat)] text-[var(--text-accent)] text-xs tracking-[0.15em] uppercase mb-4">
                Navigate
              </p>
              <ul className="space-y-2">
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

            {/* Social */}
            <div>
              <p className="font-[family-name:var(--font-montserrat)] text-[var(--text-accent)] text-xs tracking-[0.15em] uppercase mb-4">
                Connect
              </p>
              <ul className="space-y-2">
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
              <p className="font-[family-name:var(--font-montserrat)] text-[var(--text-accent)] text-xs tracking-[0.15em] uppercase mb-4">
                Newsletter
              </p>
              <p className="text-[var(--text-secondary)] text-sm mb-3">
                最新情報をお届け
              </p>
              <div className="flex">
                <input
                  type="email"
                  placeholder="email@example.com"
                  className="
                    flex-1 bg-[var(--midnight-surface)] border border-[var(--line-subtle)]
                    rounded-l-md px-3 py-2 text-sm text-[var(--text-primary)]
                    placeholder:text-[var(--text-secondary)]
                    focus:outline-none focus:border-[var(--accent-primary)]
                  "
                  aria-label="Email address for newsletter"
                />
                <button
                  className="cta-gradient px-4 py-2 rounded-r-md text-sm font-[family-name:var(--font-montserrat)] font-bold text-white"
                >
                  →
                </button>
              </div>
            </div>
          </div>

          {/* Bottom */}
          <div className="border-t border-[var(--line-subtle)] pt-6 flex flex-col md:flex-row items-center justify-between gap-4">
            <p className="text-[var(--text-secondary)] text-xs">
              &copy; 2026 Designship. All rights reserved.
            </p>
            <p className="text-[var(--text-secondary)] text-xs font-[family-name:var(--font-montserrat)] tracking-wider">
              Connect the Dots, Create the Constellation
            </p>
          </div>
        </div>
      </footer>
    </section>
  );
}
