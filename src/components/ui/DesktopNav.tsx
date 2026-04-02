"use client";

import { motion } from "framer-motion";
import { useEffect, useState } from "react";

const sections = [
  { id: "portal", number: "01" },
  { id: "manifesto", number: "02" },
  { id: "numbers", number: "03" },
  { id: "speakers", number: "04" },
  { id: "program", number: "05" },
  { id: "experience", number: "06" },
  { id: "sponsors", number: "07" },
  { id: "tickets", number: "08" },
];

export default function DesktopNav() {
  const [active, setActive] = useState("portal");

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActive(entry.target.id);
          }
        });
      },
      { rootMargin: "-40% 0px -40% 0px" }
    );

    sections.forEach(({ id }) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  return (
    <nav
      className="fixed left-6 top-1/2 -translate-y-1/2 z-40 hidden lg:flex flex-col gap-3"
      aria-label="Section navigation"
    >
      {sections.map(({ id, number }) => (
        <a
          key={id}
          href={`#${id}`}
          className="group flex items-center gap-3"
          aria-label={`Go to section ${number}`}
          aria-current={active === id ? "true" : undefined}
        >
          <motion.div
            className={`
              w-2 h-2 rounded-full transition-all duration-300
              ${
                active === id
                  ? "bg-[var(--accent-primary)] scale-125"
                  : "bg-[var(--midnight-elevated)] group-hover:bg-[var(--text-secondary)]"
              }
            `}
          />
          <span
            className={`
              font-[family-name:var(--font-space-mono)] text-[10px] tracking-wider
              transition-all duration-300
              ${
                active === id
                  ? "text-[var(--text-accent)] opacity-100"
                  : "text-[var(--text-secondary)] opacity-0 group-hover:opacity-100"
              }
            `}
          >
            {number}
          </span>
        </a>
      ))}
    </nav>
  );
}
