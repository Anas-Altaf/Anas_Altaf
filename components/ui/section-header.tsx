import React from "react";
import { cn } from "@/lib/utils";

interface SectionHeaderProps {
  label: string;
  title: string;
  subtitle?: string;
  className?: string;
  align?: "left" | "center";
}

export function SectionHeader({
  label,
  title,
  subtitle,
  className,
  align = "center",
}: SectionHeaderProps) {
  return (
    <div className={cn(align === "center" ? "text-center" : "text-left", "mb-12", className)}>
      <span className="inline-block font-mono text-sm font-medium tracking-widest uppercase text-[var(--p-primary)] mb-3 px-3 py-1 rounded border border-[var(--p-primary)]/25 bg-[var(--p-primary)]/8">
        {label}
      </span>
      <h2 className="text-3xl md:text-4xl lg:text-5xl font-semibold text-[var(--p-text)] mt-2">
        {title}
      </h2>
      {subtitle && (
        <p className="mt-4 text-[var(--p-muted)] max-w-2xl mx-auto text-base md:text-lg leading-relaxed">
          {subtitle}
        </p>
      )}
    </div>
  );
}
