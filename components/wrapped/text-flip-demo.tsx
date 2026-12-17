"use client";
import { ContainerTextFlip } from "@/components/ui/container-text-flip";
import { motion } from "motion/react";

export function ContainerTextFlipDemo() {
  const words = ["scalable", "automated", "secure", "resilient", "observable"];
  return (
    <motion.h2
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      className="mb-6 z-10 text-center text-2xl md:text-4xl leading-normal font-semibold tracking-tight"
      style={{ color: "var(--p-muted)" }}
      layout
    >
      <div className="inline-block px-10">
        Ship infrastructure that is 10x{" "}
        <ContainerTextFlip words={words} interval={2000} />
      </div>
    </motion.h2>
  );
}
