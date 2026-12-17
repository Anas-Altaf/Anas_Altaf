export interface Certification {
  icon: string;
  title: string;
  issuer: string;
}

export interface SkillCategory {
  name: string;
  items: string[];
}

export const certifications: Certification[] = [
  { icon: "🏆", title: "Solutions Architect Professional", issuer: "Amazon Web Services" },
  { icon: "⚡", title: "DevOps Engineer Professional", issuer: "Amazon Web Services" },
  { icon: "🛡️", title: "Security Specialty", issuer: "Amazon Web Services" },
  { icon: "🔧", title: "SysOps Administrator", issuer: "Amazon Web Services" },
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
