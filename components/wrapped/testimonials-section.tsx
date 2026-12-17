"use client";
import { motion } from "motion/react";
import { SectionHeader } from "@/components/ui/section-header";
import { MacWindowCard, CodeHeading, CodeBlockquote, CodeProp } from "@/components/ui/mac-window-card";
import { testimonials } from "@/data/testimonials-data";

const filenames = ["review-sc.md", "review-mr.md", "review-aj.md"];

export function TestimonialsSection() {
  return (
    <section className="w-full py-24 px-6" style={{ backgroundColor: "var(--p-surface)" }}>
      <div className="max-w-6xl mx-auto">
        <SectionHeader label="Social Proof" title="What Clients Say" />
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {testimonials.map((t, i) => (
            <motion.div
              key={t.name}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
            >
              <MacWindowCard filename={filenames[i] ?? "review.md"} status="verified">
                <CodeHeading level={2}>{t.name}</CodeHeading>
                <div className="text-xs font-mono mt-0.5 mb-3" style={{ color: "var(--p-muted)" }}>
                  // {t.designation}
                </div>
                <CodeBlockquote>
                  {t.quote}
                </CodeBlockquote>
                <div className="mt-3 pt-2" style={{ borderTop: "1px solid var(--p-border)" }}>
                  <CodeProp name="initials" value={t.initials} />
                </div>
              </MacWindowCard>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
