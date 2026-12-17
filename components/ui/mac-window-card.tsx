"use client";
import { cn } from "@/lib/utils";
import React from "react";

// ── Card shell ────────────────────────────────────────────────────────────────

interface MacWindowCardProps {
  filename: string;
  status?: string;
  children: React.ReactNode;
  className?: string;
}

export function MacWindowCard({ filename, status, children, className }: MacWindowCardProps) {
  return (
    <div
      className={cn("mac-card group rounded-xl overflow-hidden transition-shadow duration-300 h-full flex flex-col", className)}
      style={{ backgroundColor: "var(--p-bg)" }}
    >
      {/* Title bar */}
      <div
        className="flex items-center justify-between px-4 py-2.5 gap-3 flex-shrink-0"
        style={{ backgroundColor: "var(--p-bg)", borderBottom: "1px solid color-mix(in srgb, var(--p-primary) 30%, var(--p-border))" }}
      >
        <div className="flex items-center gap-1.5 min-w-0">
          <span className="h-3 w-3 rounded-full flex-shrink-0 bg-[#ff5f57]" />
          <span className="h-3 w-3 rounded-full flex-shrink-0 bg-[#febc2e]" />
          <span className="h-3 w-3 rounded-full flex-shrink-0 bg-[#28c840]" />
          <span
            className="ml-2 text-xs font-mono truncate transition-colors duration-300 group-hover:text-[var(--p-hover)]"
            style={{ color: "var(--p-muted)" }}
          >
            {filename}
          </span>
        </div>
        {status && (
          <div className="flex items-center gap-1.5 flex-shrink-0">
            <span
              className="h-2 w-2 rounded-full flex-shrink-0 transition-colors duration-300 group-hover:bg-[var(--p-hover)]"
              style={{ backgroundColor: "var(--p-primary)" }}
            />
            <span
              className="text-xs font-mono whitespace-nowrap transition-colors duration-300 group-hover:text-[var(--p-hover)]"
              style={{ color: "var(--p-muted)" }}
            >
              {status}
            </span>
          </div>
        )}
      </div>

      {/* Content */}
      <div className="p-5 flex-1 flex flex-col" style={{ backgroundColor: "var(--p-bg)" }}>{children}</div>
    </div>
  );
}

// ── Readable card helpers (sans-serif) ───────────────────────────────────────

/** Bold card heading — uses display font */
export function CardTitle({ children, tag }: { children: React.ReactNode; tag?: string }) {
  return (
    <div className="mb-2">
      {tag && (
        <span
          className="text-xs font-mono uppercase tracking-widest block mb-1 transition-colors duration-300 group-hover:text-[var(--p-hover)]"
          style={{ color: "var(--p-primary)" }}
        >
          {tag}
        </span>
      )}
      <h3
        className="font-semibold text-base leading-snug transition-colors duration-300 group-hover:text-[var(--p-hover)]"
        style={{ color: "var(--p-text)" }}
      >
        {children}
      </h3>
    </div>
  );
}

/** Body description text — system sans-serif for readability */
export function CardBody({ children }: { children: React.ReactNode }) {
  return (
    <p
      className="text-sm leading-relaxed mb-4"
      style={{ color: "var(--p-muted)" }}
    >
      {children}
    </p>
  );
}

/** Metric stats row */
export function CardMetrics({ metrics }: { metrics: { label: string; value: string }[] }) {
  return (
    <div className="flex flex-wrap gap-5 mb-4">
      {metrics.map((m) => (
        <div key={m.label}>
          <div
            className="text-lg font-bold font-mono leading-none transition-colors duration-300 group-hover:text-[var(--p-hover)]"
            style={{ color: "var(--p-primary)" }}
          >
            {m.value}
          </div>
          <div className="text-xs mt-0.5" style={{ color: "var(--p-muted)" }}>
            {m.label}
          </div>
        </div>
      ))}
    </div>
  );
}

/** Tag chips */
export function CardTags({ items }: { items: string[] }) {
  return (
    <div className="flex flex-wrap gap-1.5 mt-auto">
      {items.map((tag) => (
        <span
          key={tag}
          className="text-xs font-mono px-2 py-0.5 rounded transition-colors duration-300 group-hover:border-[var(--p-hover)] group-hover:text-[var(--p-hover)]"
          style={{
            border: "1px solid var(--p-border)",
            color: "var(--p-muted)",
            backgroundColor: "var(--p-surface2)",
          }}
        >
          {tag}
        </span>
      ))}
    </div>
  );
}

// ── Code token helpers (for testimonials / skills / pure code cards) ──────────

/** "key" : "value"  // comment — proper JetBrains Mono code style */
export function CodeProp({
  name,
  value,
  comment,
}: {
  name: string;
  value: string;
  comment?: string;
}) {
  return (
    <div className="flex flex-wrap items-baseline gap-1 leading-relaxed text-sm font-mono">
      <span
        className="transition-colors duration-300 group-hover:text-[var(--p-hover)]"
        style={{ color: "var(--p-code-str)" }}
      >
        &quot;{name}&quot;
      </span>
      <span style={{ color: "var(--p-code-comment)" }}>:</span>
      <span
        className="transition-colors duration-300 group-hover:text-[var(--p-hover)]"
        style={{ color: "var(--p-code-str)" }}
      >
        &quot;{value}&quot;
      </span>
      {comment && (
        <span className="text-xs" style={{ color: "var(--p-code-comment)" }}>
          {" // "}
          {comment}
        </span>
      )}
    </div>
  );
}

/** "key" : ["a", "b", "c"] */
export function CodeArray({
  name,
  items,
  max = 3,
}: {
  name: string;
  items: string[];
  max?: number;
}) {
  const visible = items.slice(0, max);
  const overflow = items.length - visible.length;
  return (
    <div className="flex flex-wrap items-baseline gap-0.5 leading-relaxed text-sm font-mono">
      <span
        className="transition-colors duration-300 group-hover:text-[var(--p-hover)]"
        style={{ color: "var(--p-code-str)" }}
      >
        &quot;{name}&quot;
      </span>
      <span style={{ color: "var(--p-code-comment)" }}>: [</span>
      {visible.map((item, i) => (
        <span key={item}>
          <span
            className="transition-colors duration-300 group-hover:text-[var(--p-hover)]"
            style={{ color: "var(--p-code-str)" }}
          >
            &quot;{item}&quot;
          </span>
          {i < visible.length - 1 && (
            <span style={{ color: "var(--p-code-comment)" }}>,</span>
          )}
        </span>
      ))}
      {overflow > 0 && (
        <span className="text-xs" style={{ color: "var(--p-code-comment)" }}>
          , +{overflow}
        </span>
      )}
      <span style={{ color: "var(--p-code-comment)" }}>]</span>
    </div>
  );
}

/** $ terminal command */
export function CodeTerminal({ cmd }: { cmd: string }) {
  return (
    <div className="pt-3 mt-auto" style={{ borderTop: "1px solid color-mix(in srgb, var(--p-primary) 30%, var(--p-border))" }}>
      <span
        className="text-sm font-mono transition-all duration-300 group-hover:brightness-125"
        style={{ color: "var(--p-code-cmd)" }}
      >
        $ {cmd}
      </span>
    </div>
  );
}

/** Markdown blockquote — testimonials */
export function CodeBlockquote({ children }: { children: React.ReactNode }) {
  return (
    <div
      className="pl-3 py-1 leading-relaxed transition-colors duration-300 text-sm"
      style={{
        borderLeft: "3px solid var(--p-primary)",
        color: "var(--p-muted)",
      }}
    >
      {children}
    </div>
  );
}

/** ## markdown heading */
export function CodeHeading({
  level = 2,
  children,
}: {
  level?: 1 | 2 | 3;
  children: React.ReactNode;
}) {
  const prefix = "#".repeat(level);
  return (
    <div
      className="font-semibold text-base leading-snug mb-1 transition-colors duration-300 group-hover:text-[var(--p-hover)]"
      style={{ color: "var(--p-text)" }}
    >
      <span
        className="font-mono mr-1 transition-colors duration-300 group-hover:text-[var(--p-hover)]"
        style={{ color: "var(--p-primary)" }}
      >
        {prefix}
      </span>
      {children}
    </div>
  );
}
