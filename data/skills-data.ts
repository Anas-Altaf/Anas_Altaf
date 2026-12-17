import type { LucideIcon } from "lucide-react";
import { Award, Zap, ShieldCheck, Wrench } from "lucide-react";

export interface Certification {
  icon: LucideIcon;
  title: string;
  issuer: string;
}

export interface SkillCategory {
  name: string;
  items: string[];
}

export const certifications: Certification[] = [
  { icon: Award, title: "Solutions Architect Professional", issuer: "Amazon Web Services" },
  { icon: Zap, title: "DevOps Engineer Professional", issuer: "Amazon Web Services" },
  { icon: ShieldCheck, title: "Security Specialty", issuer: "Amazon Web Services" },
  { icon: Wrench, title: "SysOps Administrator", issuer: "Amazon Web Services" },
];

export const skillCategories: SkillCategory[] = [
  {
    name: "AWS Services",
    items: ["EC2", "EKS", "ECS", "Lambda", "RDS", "Aurora", "S3", "CloudFront", "Route53", "VPC", "IAM", "SQS", "SNS", "CloudWatch", "CodePipeline"],
  },
  {
    name: "Infrastructure as Code",
    items: ["Terraform", "CloudFormation", "AWS CDK", "Pulumi", "Ansible"],
  },
  {
    name: "Containers & Orchestration",
    items: ["Kubernetes", "Docker", "Helm", "Istio", "ArgoCD"],
  },
  {
    name: "CI/CD & Monitoring",
    items: ["GitHub Actions", "Jenkins", "GitLab CI", "Datadog", "Grafana", "Prometheus"],
  },
  {
    name: "Languages & Scripting",
    items: ["Python", "Bash", "Go", "TypeScript", "HCL"],
  },
];
