export interface ProjectMetric {
  label: string;
  value: string;
}

export interface Project {
  type: string;
  name: string;
  description: string;
  metrics: ProjectMetric[];
  stack: string[];
  featured?: boolean;
  architecture?: string[];
  filename: string;
  cmd: string;
}

export const projects: Project[] = [
  {
    featured: true,
    type: "Live Infrastructure",
    name: "Multi-Region AWS Infrastructure for Fintech SaaS",
    description:
      "Designed and deployed a multi-region, active-active AWS architecture for a fintech platform processing $50M+ daily transactions. Achieved 99.99% uptime across 3 AWS regions with automated failover in under 30 seconds.",
    architecture: [
      "Route53 (Latency Routing)",
      "├── us-east-1 ── ALB → ECS Fargate → Aurora RDS (Primary)",
      "│                              ↕",
      "└── eu-west-1 ── ALB → ECS Fargate → Aurora RDS (Replica)",
      "                 S3 + CloudFront (Static)",
      "                 ElastiCache (Redis)",
      "                 SQS → Lambda (Async)",
    ],
    metrics: [
      { label: "Uptime", value: "99.99%" },
      { label: "Failover Time", value: "30s" },
      { label: "Monthly Savings", value: "$18k" },
    ],
    stack: ["ECS Fargate", "Aurora Global", "Route53", "ALB", "ElastiCache", "Terraform"],
    filename: "fintech-infra.tf",
    cmd: "terraform apply -var-file=prod.tfvars --auto-approve",
  },
  {
    type: "Pipeline Engineering",
    name: "Zero-Downtime Deployment Pipeline",
    description:
      "Built a full blue/green deployment pipeline with automated canary releases, rollback triggers on CloudWatch alarms, and Slack notifications at every stage.",
    metrics: [
      { label: "Deploy Time", value: "12min" },
      { label: "Downtime Events", value: "0" },
    ],
    stack: ["CodePipeline", "CodeDeploy", "GitHub Actions", "CloudWatch"],
    filename: "deploy-pipeline.yml",
    cmd: "aws codepipeline start-pipeline-execution --name prod",
  },
  {
    type: "Platform Engineering",
    name: "Production EKS Cluster",
    description:
      "Stood up a production EKS cluster with Karpenter autoscaling, ArgoCD GitOps, Istio service mesh, and full observability via Prometheus + Grafana.",
    metrics: [
      { label: "Microservices", value: "200+" },
      { label: "Cost Reduction", value: "60%" },
    ],
    stack: ["EKS", "Karpenter", "ArgoCD", "Istio", "Helm"],
    filename: "eks-cluster.yaml",
    cmd: "kubectl get nodes -o wide --all-namespaces",
  },
  {
    type: "IaC Module Library",
    name: "Terraform Module Registry",
    description:
      "Open-source Terraform module library covering VPC networking, EKS, RDS, and security baselines. Used by 20+ organizations, 400+ GitHub stars.",
    metrics: [
      { label: "GitHub Stars", value: "400+" },
      { label: "Organizations", value: "20+" },
    ],
    stack: ["Terraform", "HCL", "GitHub Actions", "AWS"],
    filename: "module-registry.tf",
    cmd: "terraform init && terraform validate",
  },
];
