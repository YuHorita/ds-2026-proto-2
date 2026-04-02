"use client";

import { motion } from "framer-motion";
import CTAButton from "../ui/CTAButton";

const ticketTiers = [
  {
    name: "早割チケット",
    nameEn: "Early Bird",
    price: "近日公開",
    desc: "お得な早期購入チケット",
    highlight: true,
  },
  {
    name: "一般チケット",
    nameEn: "Regular",
    price: "近日公開",
    desc: "通常チケット",
    highlight: false,
  },
  {
    name: "学生チケット",
    nameEn: "Student",
    price: "近日公開",
    desc: "学生の方向けチケット",
    highlight: false,
  },
];

const footerLinks = [
  { label: "コンセプト", href: "#manifesto" },
  { label: "登壇者", href: "#speakers" },
  { label: "プログラム", href: "#program" },
  { label: "スポンサー", href: "#sponsors" },
];

const socialLinks = [
  { label: "Twitter / X", href: "#" },
  { label: "Instagram", href: "#" },
  { label: "note", href: "#" },
];

export default function CTAFooter() {
  return (
    <section id="tickets" className="relative z-10">
      {/* CTA Section */}
      <div className="section-padding">
        <div className="max-w-5xl mx-auto text-center section-backdrop">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <p className="font-[family-name:var(--font-space-mono)] text-[var(--text-accent)] text-sm tracking-[0.2em] mb-4">
              [08]
            </p>

            <h2 className="font-bold text-3xl md:text-5xl mb-4 tracking-tight text-[var(--text-primary)]">
              あなたの
              <span style={{ color: "var(--accent-warm)" }}>席</span>
              を、確保する
            </h2>
            <p className="text-[var(--text-secondary)] text-base md:text-lg mb-12">
              年に一度のデザインの祭典で、会いましょう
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
                      ? "border-[var(--accent-warm)] bg-[var(--midnight-surface)]"
                      : "border-[var(--line-subtle)] bg-[var(--midnight-surface)]"
                  }
                `}
              >
                {tier.highlight && (
                  <span
                    className="inline-block text-[10px] tracking-[0.15em] mb-2"
                    style={{ color: "var(--accent-warm)" }}
                  >
                    おすすめ
                  </span>
                )}
                <h3 className="font-bold text-lg text-[var(--text-primary)]">
                  {tier.name}
                </h3>
                <p className="font-[family-name:var(--font-space-mono)] text-xs text-[var(--text-secondary)] mt-0.5">
                  {tier.nameEn}
                </p>
                <p className="font-[family-name:var(--font-space-mono)] text-2xl text-[var(--text-primary)] mt-3">
                  {tier.price}
                </p>
                <p className="text-[var(--text-secondary)] text-sm mt-2">
                  {tier.desc}
                </p>
              </motion.div>
            ))}
          </div>

          <CTAButton size="large">チケットを手に入れる</CTAButton>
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
                渋谷、東京
              </p>
            </div>

            {/* Links */}
            <div>
              <p
                className="text-xs tracking-wide mb-4"
                style={{ color: "var(--accent-warm-light)" }}
              >
                ナビゲーション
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
              <p
                className="text-xs tracking-wide mb-4"
                style={{ color: "var(--accent-warm-light)" }}
              >
                SNS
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
              <p
                className="text-xs tracking-wide mb-4"
                style={{ color: "var(--accent-warm-light)" }}
              >
                ニュースレター
              </p>
              <p className="text-[var(--text-secondary)] text-sm mb-3">
                最新情報をお届けします
              </p>
              <div className="flex">
                <input
                  type="email"
                  placeholder="メールアドレス"
                  className="
                    flex-1 bg-[var(--midnight-surface)] border border-[var(--line-subtle)]
                    rounded-l-md px-3 py-2 text-sm text-[var(--text-primary)]
                    placeholder:text-[var(--text-secondary)]
                    focus:outline-none focus:border-[var(--accent-warm)]
                  "
                  aria-label="ニュースレター登録用メールアドレス"
                />
                <button className="cta-gradient px-4 py-2 rounded-r-md text-sm font-bold text-white">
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
            <p className="text-[var(--text-secondary)] text-xs tracking-wider">
              なぜあなたは、デザインをするのですか？
            </p>
          </div>
        </div>
      </footer>
    </section>
  );
}
