"use client";

import { motion } from "framer-motion";
import { useState } from "react";
import SectionLabel from "../ui/SectionLabel";

const testimonials = [
  {
    quote:
      "普段は画面の向こうにいる人たちと、同じ空間で同じ話題で盛り上がれる。この感覚は配信では得られないものでした。",
    name: "UIデザイナー",
    year: "2025年参加",
  },
  {
    quote:
      "自分がなぜデザインを続けているのか、改めて考えるきっかけになりました。帰りの電車でスケッチブックを開いていた自分がいました。",
    name: "プロダクトデザイナー",
    year: "2025年参加",
  },
  {
    quote:
      "隣の席の人と話したら同じ課題を抱えていて、今でも月一で情報交換しています。カンファレンスで得た最大の財産です。",
    name: "アートディレクター",
    year: "2024年参加",
  },
];

export default function Experience() {
  const [isExpanded, setIsExpanded] = useState(false);

  return (
    <section id="experience" className="relative z-10 section-padding">
      <div className="max-w-5xl mx-auto">
        <SectionLabel number="06" label="これまで" />

        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="font-bold text-2xl md:text-4xl mb-3 tracking-tight text-[var(--text-primary)]"
        >
          参加者の声
        </motion.h2>
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
          className="text-[var(--text-secondary)] text-sm mb-12"
        >
          昨年のDesignshipを振り返る
        </motion.p>

        {/* Video Window */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8 }}
          className="relative mb-16"
        >
          <motion.div
            layout
            onClick={() => setIsExpanded(!isExpanded)}
            className={`
              mx-auto cursor-pointer overflow-hidden
              border border-[var(--line-subtle)]
              transition-all duration-500
              ${
                isExpanded
                  ? "rounded-lg w-full aspect-video"
                  : "rounded-2xl w-full max-w-2xl aspect-video"
              }
            `}
          >
            <div
              className="w-full h-full flex flex-col items-center justify-center"
              style={{
                background:
                  "linear-gradient(135deg, var(--midnight-surface) 0%, #1B1D2766 50%, var(--midnight-elevated) 100%)",
              }}
            >
              <motion.div
                whileHover={{ scale: 1.1 }}
                className="w-16 h-16 md:w-20 md:h-20 rounded-full border-2 border-[var(--text-primary)] flex items-center justify-center mb-4 opacity-60 hover:opacity-100 transition-opacity"
              >
                <svg
                  width="24"
                  height="24"
                  viewBox="0 0 24 24"
                  fill="var(--text-primary)"
                >
                  <path d="M8 5v14l11-7z" />
                </svg>
              </motion.div>
              <p className="text-[var(--text-secondary)] text-sm">
                {isExpanded ? "クリックで縮小" : "クリックで拡大"}
              </p>
              <p className="text-[var(--text-secondary)] text-xs mt-1 opacity-50">
                Designship 2025 ダイジェスト
              </p>
            </div>
          </motion.div>
        </motion.div>

        {/* Testimonials */}
        <div className="grid md:grid-cols-3 gap-6">
          {testimonials.map((t, i) => (
            <motion.blockquote
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.15, duration: 0.5 }}
              className="
                p-6 rounded-lg border border-[var(--line-subtle)]
                bg-[var(--midnight-surface)]
              "
            >
              <p className="text-[var(--text-primary)] text-sm leading-[1.9] mb-4">
                {t.quote}
              </p>
              <footer>
                <p
                  className="text-sm font-medium"
                  style={{ color: "var(--accent-warm)" }}
                >
                  — {t.name}
                </p>
                <p className="text-[var(--text-secondary)] text-xs mt-0.5">
                  {t.year}
                </p>
              </footer>
            </motion.blockquote>
          ))}
        </div>
      </div>
    </section>
  );
}
