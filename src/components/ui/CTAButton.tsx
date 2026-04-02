"use client";

import { motion } from "framer-motion";

export default function CTAButton({
  children,
  href = "#tickets",
  size = "default",
}: {
  children: React.ReactNode;
  href?: string;
  size?: "default" | "large";
}) {
  return (
    <motion.a
      href={href}
      whileHover={{ scale: 1.02 }}
      whileTap={{ scale: 0.98 }}
      className={`
        cta-gradient inline-flex items-center justify-center rounded-full
        font-[family-name:var(--font-montserrat)] font-bold text-white
        tracking-wide
        ${
          size === "large"
            ? "px-10 py-4 text-lg"
            : "px-7 py-3 text-sm"
        }
      `}
    >
      {children}
    </motion.a>
  );
}
