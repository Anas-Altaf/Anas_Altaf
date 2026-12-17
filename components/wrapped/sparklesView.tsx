"use client";
import React from "react";
import { SparklesCore } from "../ui/sparkles";
import { ContainerTextFlipDemo } from "./text-flip-demo";

export function SparklesPreview() {
  return (
    <div
      className="relative h-screen w-full flex flex-col items-center justify-center overflow-hidden"
      style={{ backgroundColor: "var(--p-bg)" }}
    >
      {/* Theme-aware grid overlay */}
      <div
        className="pointer-events-none absolute inset-0 select-none"
        style={{
          backgroundSize: "40px 40px",
          backgroundImage:
            "linear-gradient(to right, var(--p-grid) 1px, transparent 1px), linear-gradient(to bottom, var(--p-grid) 1px, transparent 1px)",
        }}
      />

      {/* Terminal-style prefix + name */}
      <div className="relative z-10 text-center px-4">
        <p
          className="text-base font-mono mb-2 tracking-widest uppercase"
          style={{ color: "var(--p-muted)" }}
        >
          Meet
        </p>
        <h1
          className="md:text-7xl text-5xl lg:text-9xl font-bold text-center relative z-10"
          style={{ color: "var(--p-text)" }}
        >
          <span style={{ color: "var(--p-primary)" }}>{">"} </span>
          Anas Altaf
        </h1>
      </div>

      {/* Sparkles */}
      <div className="w-[40rem] max-w-full h-10 relative">
        <div className="absolute inset-x-20 top-0 bg-gradient-to-r from-transparent via-[var(--p-primary)] to-transparent h-[2px] w-3/4 blur-sm" />
        <div className="absolute inset-x-20 top-0 bg-gradient-to-r from-transparent via-[var(--p-primary)] to-transparent h-px w-3/4" />
        <div className="absolute inset-x-60 top-0 bg-gradient-to-r from-transparent via-[var(--p-hover)] to-transparent h-[5px] w-1/4 blur-sm" />
        <div className="absolute inset-x-60 top-0 bg-gradient-to-r from-transparent via-[var(--p-hover)] to-transparent h-px w-1/4" />

        <SparklesCore
          background="transparent"
          minSize={0.4}
          maxSize={1}
          particleDensity={1200}
          className="w-full h-full"
          particleColor="#FFFFFF"
        />

        {/* Fade mask — uses theme bg color */}
        <div
          className="absolute inset-0 w-full h-full [mask-image:radial-gradient(350px_200px_at_top,transparent_20%,white)]"
          style={{ backgroundColor: "var(--p-bg)" }}
        />
      </div>

      <ContainerTextFlipDemo />
    </div>
  );
}
