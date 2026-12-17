import type { LucideIcon } from "lucide-react";
import { Cloud, Workflow, Blocks, Container, ShieldCheck, ChartColumn } from "lucide-react";

export interface Service {
  icon: LucideIcon;
  title: string;
  description: string;
  tags: string[];
  filename: string;
  cmd: string;
}

export const services: Service[] = [
  {
    icon: Cloud,
    title: "AWS Cloud Architecture & Migration",
    description: "Design and implement multi-region, highly available AWS architectures. Migrate legacy workloads to cloud with zero downtime strategies.",
    tags: ["EC2", "VPC", "RDS", "S3", "Route53"],
    filename: "cloud-arch.tf",
    cmd: "terraform apply --target=module.vpc",
  },
  {
    icon: Workflow,
    title: "CI/CD Pipeline Design & Automation",
    description: "Build automated delivery pipelines that ship faster and with confidence. From code commit to production in minutes, not hours.",
    tags: ["GitHub Actions", "CodePipeline", "Jenkins"],
    filename: "cicd-pipeline.yml",
    cmd: "gh workflow run deploy.yml --ref main",
  },
  {
    icon: Blocks,
    title: "Infrastructure as Code (IaC)",
    description: "Every server, network, and policy as version-controlled code. Terraform modules and CloudFormation stacks built for reusability and scale.",
    tags: ["Terraform", "CloudFormation", "CDK"],
    filename: "infrastructure.tf",
    cmd: "terraform plan -out=tfplan && terraform apply",
  },
  {
    icon: Container,
    title: "Kubernetes & Container Orchestration",
    description: "Production-grade EKS clusters, Helm chart management, and microservices architectures that scale horizontally under load.",
    tags: ["EKS", "Docker", "Helm", "ECR"],
    filename: "k8s-cluster.yaml",
    cmd: "kubectl rollout status deployment --all-namespaces",
  },
  {
    icon: ShieldCheck,
    title: "DevSecOps & Compliance",
    description: "Security baked into every pipeline stage. IAM policies, secrets management, vulnerability scanning, and SOC2/PCI compliance automation.",
    tags: ["IAM", "Secrets Manager", "GuardDuty"],
    filename: "security.yml",
    cmd: "aws guardduty list-findings --detector-id $ID",
  },
  {
    icon: ChartColumn,
    title: "Cloud Cost Optimization",
    description: "Cut cloud bills without cutting corners. Right-sizing, spot instances, reserved capacity, and real-time cost alerting systems.",
    tags: ["Cost Explorer", "Spot", "Savings Plans"],
    filename: "cost-optimizer.sh",
    cmd: "aws ce get-cost-forecast --granularity MONTHLY",
  },
];
