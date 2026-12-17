import React from "react";
import { IconBrandGithub, IconBrandLinkedin } from "@tabler/icons-react";
import { Mail, Heart } from "lucide-react";

export default function Footer() {
  return (
    <footer
      className="text-sm py-10 px-6"
      style={{
        backgroundColor: "var(--p-surface)",
        borderTop: "1px solid var(--p-border)",
        color: "var(--p-muted)",
      }}
    >
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
        {/* Left */}
        <div className="text-center md:text-left">
          <div className="font-semibold font-mono mb-1" style={{ color: "var(--p-text)" }}>
            Anas Altaf
          </div>
          <div className="text-sm flex items-center justify-center md:justify-start gap-1.5">© 2025 — Built with <Heart size={14} className="fill-current" style={{ color: "var(--p-primary)" }} aria-label="love" /> and Terraform</div>
        </div>

        {/* Center — nav */}
        <nav className="flex gap-6 text-sm font-mono">
          {["Services", "Skills", "Projects", "Experience", "Contact"].map((item) => (
            <a
              key={item}
              href={`#${item.toLowerCase()}`}
              className="text-[var(--p-muted)] hover:text-[var(--p-primary)] transition-colors duration-200"
            >
              {item}
            </a>
          ))}
        </nav>

        {/* Right — social */}
        <div className="flex gap-4">
          <a href="https://github.com/Anas-Altaf" target="_blank" rel="noopener noreferrer" className="text-[var(--p-muted)] hover:text-[var(--p-primary)] transition-colors duration-200">
            <IconBrandGithub size={18} />
          </a>
          <a href="https://www.linkedin.com/in/anasaltaf" target="_blank" rel="noopener noreferrer" className="text-[var(--p-muted)] hover:text-[var(--p-primary)] transition-colors duration-200">
            <IconBrandLinkedin size={18} />
          </a>
          <a href="mailto:anasaltaf35@gmail.com" className="text-[var(--p-muted)] hover:text-[var(--p-primary)] transition-colors duration-200">
            <Mail size={18} />
          </a>
        </div>
      </div>
    </footer>
  );
}
