import React from "react";

export interface ExperienceEntry {
  id: number;
  title: string;
  content: React.ReactNode;
}

const BulletList = ({ items }: { items: React.ReactNode[] }) => (
  <ul className="space-y-3 mt-4">
    {items.map((item, i) => (
      <li key={i} className="flex gap-2 text-sm text-[var(--p-muted)] leading-relaxed">
        <span className="text-[var(--p-primary)] mt-0.5 shrink-0">▸</span>
        <span>{item}</span>
      </li>
    ))}
  </ul>
);

export const experience: ExperienceEntry[] = [
  {
    id: 1,
    title: "Senior DevOps Engineer",
    content: (
      <div>
        <div className="flex flex-wrap gap-3 items-baseline mb-4">
          <span className="text-[var(--p-text)] font-semibold">TechCorp Solutions</span>
          <span className="text-xs text-[var(--p-muted)] font-mono">Remote / USA</span>
          <span className="text-xs text-[var(--p-primary)] font-mono ml-auto">2022 → Present</span>
        </div>
        <BulletList
          items={[
            <>Led migration of 200+ microservices from EC2 to EKS, reducing infra cost by <strong className="text-[var(--p-text)]">$22k/month</strong></>,
            <>Built multi-region DR strategy achieving <strong className="text-[var(--p-text)]">99.99% uptime</strong> SLA for 3M+ users</>,
            <>Implemented GitOps with ArgoCD, reducing deployment incidents by <strong className="text-[var(--p-text)]">85%</strong></>,
            "Created centralized observability platform (Prometheus + Grafana + Loki) across 5 AWS accounts",
          ]}
        />
      </div>
    ),
  },
  {
    id: 2,
    title: "Cloud & DevOps Engineer",
    content: (
      <div>
        <div className="flex flex-wrap gap-3 items-baseline mb-4">
          <span className="text-[var(--p-text)] font-semibold">CloudBridge Agency</span>
          <span className="text-xs text-[var(--p-muted)] font-mono">Lahore, PK</span>
          <span className="text-xs text-[var(--p-primary)] font-mono ml-auto">2020 → 2022</span>
        </div>
        <BulletList
          items={[
            "Architected AWS landing zones for 12+ enterprise clients using Control Tower and Organizations",
            <>Automated infrastructure provisioning with Terraform, cutting onboarding time from <strong className="text-[var(--p-text)]">2 weeks to 2 days</strong></>,
            "Designed CI/CD pipelines for 30+ projects using GitHub Actions and CodePipeline",
          ]}
        />
      </div>
    ),
  },
  {
    id: 3,
    title: "Junior Systems Engineer",
    content: (
      <div>
        <div className="flex flex-wrap gap-3 items-baseline mb-4">
          <span className="text-[var(--p-text)] font-semibold">StartupHub</span>
          <span className="text-xs text-[var(--p-muted)] font-mono">Karachi, PK</span>
          <span className="text-xs text-[var(--p-primary)] font-mono ml-auto">2019 → 2020</span>
        </div>
        <BulletList
          items={[
            "Managed Linux servers and introduced Docker containerization across dev environments",
            "Set up basic CI/CD with Jenkins and deployed first production workloads to AWS",
          ]}
        />
      </div>
    ),
  },
];
