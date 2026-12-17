"use client";
import { motion } from "motion/react";
import { SectionHeader } from "@/components/ui/section-header";
import { certifications, skillCategories } from "@/data/skills-data";

export function SkillsSection() {
  return (
    <section className="w-full py-24 px-6" style={{ backgroundColor: "var(--p-surface)" }}>
      <div className="max-w-6xl mx-auto">
        <SectionHeader label="Tech Arsenal" title="Skills & Certifications" />

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Left — Certifications */}
          <motion.div
            initial={{ opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h3 className="text-base font-semibold mb-5 flex items-center gap-2" style={{ color: "var(--p-text)" }}>
              <span style={{ color: "var(--p-primary)" }}>▸</span> AWS Certifications
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {certifications.map((cert, i) => (
                <motion.div
                  key={cert.title}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: i * 0.08 }}
                  className="mac-card group rounded-lg p-4 flex items-start gap-3 transition-shadow duration-300"
                  style={{ backgroundColor: "var(--p-bg)" }}
                >
                  <cert.icon className="h-6 w-6 flex-shrink-0 mt-0.5" style={{ color: "var(--p-primary)" }} aria-hidden="true" />
                  <div className="min-w-0">
                    <div
                      className="text-sm font-semibold leading-snug mb-1 transition-colors duration-300 group-hover:text-[var(--p-hover)]"
                      style={{ color: "var(--p-text)" }}
                    >
                      {cert.title}
                    </div>
                    <div className="text-xs mb-2" style={{ color: "var(--p-muted)" }}>
                      {cert.issuer}
                    </div>
                    <span
                      className="inline-flex items-center gap-1 text-xs px-2 py-0.5 rounded-full"
                      style={{
                        backgroundColor: "color-mix(in srgb, var(--p-primary) 12%, transparent)",
                        color: "var(--p-primary)",
                        border: "1px solid color-mix(in srgb, var(--p-primary) 30%, transparent)",
                      }}
                    >
                      <span className="h-1.5 w-1.5 rounded-full flex-shrink-0" style={{ backgroundColor: "var(--p-primary)" }} />
                      Active
                    </span>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Right — Skill categories */}
          <motion.div
            initial={{ opacity: 0, x: 24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="space-y-5"
          >
            {skillCategories.map((cat) => (
              <div key={cat.name}>
                <h4
                  className="text-xs tracking-widest uppercase mb-2.5 font-semibold"
                  style={{ color: "var(--p-primary)" }}
                >
                  {cat.name}
                </h4>
                <div className="flex flex-wrap gap-2">
                  {cat.items.map((item) => (
                    <span
                      key={item}
                      className="text-sm px-3 py-1 rounded transition-colors duration-200"
                      style={{
                        border: "1px solid var(--p-border)",
                        color: "var(--p-muted)",
                        backgroundColor: "var(--p-bg)",
                      }}
                      onMouseEnter={(e) => {
                        const el = e.currentTarget as HTMLSpanElement;
                        el.style.borderColor = "color-mix(in srgb, var(--p-hover) 45%, transparent)";
                        el.style.color = "var(--p-hover)";
                      }}
                      onMouseLeave={(e) => {
                        const el = e.currentTarget as HTMLSpanElement;
                        el.style.borderColor = "var(--p-border)";
                        el.style.color = "var(--p-muted)";
                      }}
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
