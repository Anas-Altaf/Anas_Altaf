"use client";
import { motion } from "motion/react";
import { SectionHeader } from "@/components/ui/section-header";
import { MacWindowCard, CardTitle, CardBody, CardTags, CodeTerminal } from "@/components/ui/mac-window-card";
import { services } from "@/data/services-data";

export function ServicesGrid() {
  return (
    <section className="w-full py-24 px-6" style={{ backgroundColor: "var(--p-bg)" }}>
      <div className="max-w-6xl mx-auto">
        <SectionHeader
          label="What I Do"
          title="Core Services"
          subtitle="End-to-end DevOps and cloud engineering, from zero to production-ready."
        />
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {services.map((service, i) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.08 }}
              className="h-full"
            >
              <MacWindowCard filename={service.filename} status="service">
                {/* Icon + title */}
                <div className="flex items-start gap-3 mb-3">
                  <service.icon className="h-6 w-6 flex-shrink-0 mt-0.5" style={{ color: "var(--p-primary)" }} aria-hidden="true" />
                  <CardTitle>{service.title}</CardTitle>
                </div>
                {/* Description */}
                <CardBody>{service.description}</CardBody>
                {/* Tags + terminal at bottom */}
                <CardTags items={service.tags} />
                <CodeTerminal cmd={service.cmd} />
              </MacWindowCard>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
