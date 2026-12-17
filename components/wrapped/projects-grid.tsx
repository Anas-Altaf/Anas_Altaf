"use client";
import { motion } from "motion/react";
import { SectionHeader } from "@/components/ui/section-header";
import { MacWindowCard, CardTitle, CardBody, CardMetrics, CardTags, CodeTerminal } from "@/components/ui/mac-window-card";
import { projects } from "@/data/projects-data";

export function ProjectsGrid() {
  const featured = projects.find((p) => p.featured);
  const rest = projects.filter((p) => !p.featured);

  return (
    <section className="w-full py-24 px-6" style={{ backgroundColor: "var(--p-bg)" }}>
      <div className="max-w-6xl mx-auto">
        <SectionHeader
          label="Case Studies"
          title="Featured Projects"
          subtitle="Real infrastructure problems, real solutions, real numbers."
        />

        {/* Featured project */}
        {featured && (
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="mb-4"
          >
            <MacWindowCard filename={featured.filename} status="featured">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                {/* Left column */}
                <div className="flex flex-col">
                  <CardTitle tag={featured.type}>{featured.name}</CardTitle>
                  <CardBody>{featured.description}</CardBody>
                  <CardMetrics metrics={featured.metrics} />
                  <CardTags items={featured.stack} />
                </div>
                {/* Right column — architecture diagram */}
                {featured.architecture && (
                  <div
                    className="rounded-lg p-4 text-xs font-mono leading-relaxed overflow-x-auto self-start"
                    style={{
                      backgroundColor: "var(--p-bg)",
                      border: "1px solid var(--p-border)",
                      color: "var(--p-muted)",
                    }}
                  >
                    {featured.architecture.map((line, i) => (
                      <div key={i}>{line}</div>
                    ))}
                  </div>
                )}
              </div>
              <CodeTerminal cmd={featured.cmd} />
            </MacWindowCard>
          </motion.div>
        )}

        {/* Regular project cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {rest.map((project, i) => (
            <motion.div
              key={project.name}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.08 }}
              className="h-full"
            >
              <MacWindowCard filename={project.filename} status="deployed">
                <CardTitle tag={project.type}>{project.name}</CardTitle>
                <CardBody>{project.description}</CardBody>
                <CardMetrics metrics={project.metrics} />
                <CardTags items={project.stack} />
                <CodeTerminal cmd={project.cmd} />
              </MacWindowCard>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
