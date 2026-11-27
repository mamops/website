"use client";

import { motion } from "framer-motion";

const modules = [
  { color: "bg-sky", delay: 0 },
  { color: "bg-navy", delay: 0.1 },
  { color: "bg-orange", delay: 0.2 },
  { color: "bg-yellow", delay: 0.15 },
  { color: "bg-ink", delay: 0.25 },
  { color: "bg-cream-deep", delay: 0.05 },
];

export function OrganicSystem({ className = "" }: { className?: string }) {
  return (
    <div
      className={`grid grid-cols-3 grid-rows-3 gap-2 md:gap-3 ${className}`}
      aria-hidden
    >
      {modules.map((m, i) => (
        <motion.div
          key={i}
          initial={{ opacity: 0, scale: 0.92 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ delay: m.delay, duration: 0.5 }}
          className={`${m.color} min-h-16 md:min-h-24 rounded-2xl md:rounded-3xl ${
            i === 0 ? "col-span-2 row-span-2" : ""
          } ${i === 4 ? "rounded-[2rem]" : ""}`}
        />
      ))}
    </div>
  );
}

/** Floating modular nodes inspired by the logo mark */
export function MarkConstellation({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 400 320"
      className={className}
      aria-hidden
      xmlns="http://www.w3.org/2000/svg"
    >
      <circle cx="200" cy="160" r="48" fill="#71A5C0" opacity="0.9" />
      <circle cx="120" cy="200" r="32" fill="#F59024" />
      <circle cx="290" cy="110" r="40" fill="#FFCB5F" />
      <circle cx="310" cy="230" r="28" fill="#00557D" />
      <path
        d="M200 112 C230 80 280 90 300 130 C320 170 290 210 250 220"
        fill="none"
        stroke="#282538"
        strokeWidth="2"
        strokeDasharray="6 8"
        opacity="0.35"
      />
      <path
        d="M140 180 C160 140 200 130 230 150"
        fill="none"
        stroke="#F59024"
        strokeWidth="2.5"
        strokeLinecap="round"
      />
    </svg>
  );
}