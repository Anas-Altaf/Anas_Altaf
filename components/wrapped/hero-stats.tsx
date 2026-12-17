"use client";
import { motion } from "motion/react";
import { stats } from "@/data/stats-data";

export function HeroStats() {
  return (
    <div
      className="w-full"
      style={{
        backgroundColor: "var(--p-surface)",
        borderTop: "1px solid var(--p-border)",
        borderBottom: "1px solid var(--p-border)",
      }}
    >
      <div className="max-w-5xl mx-auto px-6 py-10 grid grid-cols-2 md:grid-cols-4 gap-6">
        {stats.map((stat, i) => (
          <motion.div
            key={stat.label}
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: i * 0.08 }}
            className="text-center"
          >
            <div className="text-3xl md:text-4xl font-bold font-mono" style={{ color: "var(--p-primary)" }}>
              {stat.value}
            </div>
            <div className="mt-1 text-sm md:text-base tracking-wide" style={{ color: "var(--p-muted)" }}>
              {stat.label}
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
