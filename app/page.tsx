import type { Metadata } from "next";
import { SparklesPreview } from "@/components/wrapped/sparklesView";
import { HeroStats } from "@/components/wrapped/hero-stats";
import { ServicesGrid } from "@/components/wrapped/services-grid";
import { SkillsSection } from "@/components/wrapped/skills-section";
import { ProjectsGrid } from "@/components/wrapped/projects-grid";
import { ExperienceSection } from "@/components/wrapped/experience-section";
import InfiniteSliderPreview from "@/components/infinite-slider-preview";
import { TestimonialsSection } from "@/components/wrapped/testimonials-section";
import { ContactSection } from "@/components/wrapped/contact-section";
import Footer from "@/components/footer";
import { GradientDivider } from "@/components/ui/gradient-divider";
import { OrganizationJsonLd } from "@/components/JsonLd";

export const metadata: Metadata = {
  title: "Anas Altaf - DevOps Engineer | AWS Cloud Architect | SRE | Portfolio",
  description:
    "Explore Anas Altaf's DevOps portfolio — AWS cloud architecture, CI/CD pipelines, Kubernetes clusters, Terraform IaC, and DevSecOps. Building infrastructure that ships fast and stays reliable.",
  keywords: [
    "Anas Altaf DevOps portfolio",
    "AWS cloud architect",
    "Kubernetes engineer",
    "Terraform infrastructure",
    "CI/CD pipeline engineer",
    "DevOps engineer Pakistan",
    "SRE portfolio",
    "Cloud automation",
    "GitOps",
    "Infrastructure as Code",
  ],
  openGraph: {
    title: "Anas Altaf - DevOps Engineer | AWS Cloud Architect | SRE",
    description: "DevOps Engineer & AWS Cloud Architect — CI/CD, Kubernetes, Terraform, and cloud-native infrastructure.",
    type: "website",
    images: [{ url: "/og-home.jpg", width: 1200, height: 630, alt: "Anas Altaf - DevOps Engineer Portfolio" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Anas Altaf - DevOps Engineer | AWS Cloud Architect | SRE",
    description: "DevOps Engineer & AWS Cloud Architect — CI/CD, Kubernetes, Terraform, and cloud-native infrastructure.",
    images: ["/og-home.jpg"],
  },
};

export default function Home() {
  return (
    <>
      <OrganizationJsonLd />

      {/* 1 — Hero (unchanged) */}
      <SparklesPreview />

      {/* 2 — Stats bar */}
      <HeroStats />

      <GradientDivider />

      {/* 3 — Services */}
      <ServicesGrid />

      <GradientDivider />

      {/* 4 — Skills & Certifications */}
      <SkillsSection />

      <GradientDivider />

      {/* 5 — Projects */}
      <ProjectsGrid />

      <GradientDivider />

      {/* 6 — Work Experience (existing timeline component) */}
      <ExperienceSection />

      {/* 7 — Tech Stack slider */}
      <InfiniteSliderPreview />

      <GradientDivider />

      {/* 8 — Testimonials */}
      <TestimonialsSection />

      <GradientDivider />

      {/* 9 — Contact */}
      <ContactSection />

      {/* 10 — Footer */}
      <Footer />
    </>
  );
}
