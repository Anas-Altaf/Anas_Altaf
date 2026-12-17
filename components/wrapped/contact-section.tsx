"use client";
import React, { useState } from "react";
import { motion } from "motion/react";
import { SectionHeader } from "@/components/ui/section-header";
import { Mail, FileText, Check, ArrowRight } from "lucide-react";
// lucide-react v1 dropped brand icons; use the Tabler brand set, as the footer does.
import { IconBrandGithub, IconBrandLinkedin } from "@tabler/icons-react";

type FormStatus = "idle" | "loading" | "success" | "error";

const cardBorder = "color-mix(in srgb, var(--p-primary) 25%, var(--p-border))";
const cardHoverBorder = "color-mix(in srgb, var(--p-hover) 60%, transparent)";

export function ContactSection() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [projectType, setProjectType] = useState("");
  const [message, setMessage] = useState("");
  const [status, setStatus] = useState<FormStatus>("idle");
  const [errorMessage, setErrorMessage] = useState("");

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setStatus("loading");
    setErrorMessage("");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, message: `[${projectType}]\n\n${message}` }),
      });
      const data = await res.json();
      if (!res.ok) { setErrorMessage(data.error ?? "Something went wrong."); setStatus("error"); return; }
      setStatus("success");
      setName(""); setEmail(""); setProjectType(""); setMessage("");
    } catch {
      setErrorMessage("Network error. Please try again.");
      setStatus("error");
    }
  };

  const inputStyle: React.CSSProperties = {
    backgroundColor: "var(--p-surface2)",
    border: "1px solid var(--p-border)",
    color: "var(--p-text)",
  };

  const inputClass = "w-full rounded-lg px-4 py-3 text-base outline-none transition-colors duration-200 placeholder-[var(--p-muted)]";

  return (
    <section className="w-full py-24 px-6" style={{ backgroundColor: "var(--p-bg)" }}>
      <div className="max-w-6xl mx-auto">
        <SectionHeader
          label="Let's Build Together"
          title="Get In Touch"
          subtitle="Open to freelance projects, full-time roles, and consulting engagements. Based in Pakistan, available globally."
        />

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Left — Contact links */}
          <motion.div
            initial={{ opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="space-y-3"
          >
            {[
              { icon: Mail, label: "Email", value: "anasaltaf35@gmail.com", href: "mailto:anasaltaf35@gmail.com" },
              { icon: IconBrandLinkedin, label: "LinkedIn", value: "linkedin.com/in/anasaltaf", href: "https://linkedin.com/in/anasaltaf" },
              { icon: IconBrandGithub, label: "GitHub", value: "github.com/Anas-Altaf", href: "https://github.com/Anas-Altaf" },
              { icon: FileText, label: "Resume", value: "Download PDF", href: "#" },
            ].map(({ icon: Icon, label, value, href }) => (
              <a
                key={label}
                href={href}
                target={href.startsWith("http") ? "_blank" : undefined}
                rel="noopener noreferrer"
                className="flex items-center gap-4 p-5 rounded-lg overflow-hidden transition-all duration-300 group"
                style={{ backgroundColor: "var(--p-surface)", border: `1px solid ${cardBorder}` }}
                onMouseEnter={(e) => { (e.currentTarget as HTMLAnchorElement).style.borderColor = cardHoverBorder; }}
                onMouseLeave={(e) => { (e.currentTarget as HTMLAnchorElement).style.borderColor = cardBorder; }}
              >
                <div
                  className="h-11 w-11 rounded-lg flex items-center justify-center shrink-0 transition-colors duration-300"
                  style={{
                    backgroundColor: "color-mix(in srgb, var(--p-primary) 12%, transparent)",
                    border: "1px solid color-mix(in srgb, var(--p-primary) 30%, transparent)",
                  }}
                >
                  <Icon className="h-5 w-5" style={{ color: "var(--p-primary)" }} />
                </div>
                <div>
                  <div className="text-sm font-mono" style={{ color: "var(--p-muted)" }}>{label}</div>
                  <div className="text-base font-medium" style={{ color: "var(--p-text)" }}>{value}</div>
                </div>
              </a>
            ))}
          </motion.div>

          {/* Right — Form */}
          <motion.div
            initial={{ opacity: 0, x: 24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            {status === "success" ? (
              <div
                className="rounded-lg p-10 text-center h-full flex flex-col items-center justify-center gap-4"
                style={{
                  border: "1px solid color-mix(in srgb, var(--p-primary) 30%, transparent)",
                  backgroundColor: "color-mix(in srgb, var(--p-primary) 5%, transparent)",
                }}
              >
                <Check className="h-12 w-12" style={{ color: "var(--p-primary)" }} aria-hidden="true" />
                <p className="text-xl font-semibold" style={{ color: "var(--p-text)" }}>Message sent!</p>
                <p className="text-base" style={{ color: "var(--p-muted)" }}>I'll get back to you shortly.</p>
                <button
                  onClick={() => setStatus("idle")}
                  className="text-sm underline"
                  style={{ color: "var(--p-primary)" }}
                >
                  Send another
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-3">
                <input
                  className={inputClass}
                  style={inputStyle}
                  placeholder="Your name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  required
                  disabled={status === "loading"}
                />
                <input
                  className={inputClass}
                  style={inputStyle}
                  type="email"
                  placeholder="your@email.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                  disabled={status === "loading"}
                />
                <input
                  className={inputClass}
                  style={inputStyle}
                  placeholder="e.g. EKS migration, CI/CD setup..."
                  value={projectType}
                  onChange={(e) => setProjectType(e.target.value)}
                  disabled={status === "loading"}
                />
                <textarea
                  className={`${inputClass} h-32 resize-none`}
                  style={inputStyle}
                  placeholder="Tell me about your infrastructure challenge..."
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  required
                  disabled={status === "loading"}
                />
                {status === "error" && (
                  <p className="text-base" style={{ color: "var(--p-primary)" }}>{errorMessage}</p>
                )}
                <button
                  type="submit"
                  disabled={status === "loading"}
                  className="w-full py-3.5 rounded-lg font-semibold text-base transition-all duration-300 disabled:opacity-60"
                  style={{ backgroundColor: "var(--p-primary)", color: "#ffffff" }}
                  onMouseEnter={(e) => { (e.currentTarget as HTMLButtonElement).style.backgroundColor = "var(--p-hover)"; (e.currentTarget as HTMLButtonElement).style.color = "#000"; }}
                  onMouseLeave={(e) => { (e.currentTarget as HTMLButtonElement).style.backgroundColor = "var(--p-primary)"; (e.currentTarget as HTMLButtonElement).style.color = "#ffffff"; }}
                >
                  {status === "loading" ? "Sending..." : <span className="inline-flex items-center gap-2">Send Message <ArrowRight size={18} aria-hidden="true" /></span>}
                </button>
              </form>
            )}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
