"use client";
import React from "react";

export interface TechCategory {
  title: string;
  description: string;
  logos: React.ReactNode[];
}

export const techStackData: TechCategory[] = [
  {
    title: "Cloud Platforms",
    description: "Designing and operating workloads across major cloud providers.",
    logos: [
      <img key="aws" src="https://img.icons8.com/nolan/96/amazon-web-services.png" alt="AWS" className="h-8 w-8" />,
      <img key="azure" src="https://img.icons8.com/fluency/96/azure-1.png" alt="Azure" className="h-6 w-6" />,
      <img key="gcp" src="https://img.icons8.com/fluency/96/google-cloud.png" alt="GCP" className="h-6 w-6" />,
      <img key="terraform" src="https://img.icons8.com/color/96/terraform.png" alt="Terraform" className="h-6 w-6" />,
      <img key="linux" src="https://img.icons8.com/color/96/linux.png" alt="Linux" className="h-6 w-6" />,
    ],
  },
  {
    title: "Container & Orchestration",
    description: "Running production workloads on Kubernetes and containerized environments.",
    logos: [
      <img key="docker" src="https://img.icons8.com/fluency/96/docker.png" alt="Docker" className="h-8 w-8" />,
      <img key="kubernetes" src="https://img.icons8.com/color/96/kubernetes.png" alt="Kubernetes" className="h-8 w-8" />,
      <img key="helm" src="https://img.icons8.com/color/96/helm.png" alt="Helm" className="h-6 w-6" />,
      <img key="ansible" src="https://img.icons8.com/color/96/ansible.png" alt="Ansible" className="h-6 w-6" />,
      <img key="github" src="https://img.icons8.com/fluency/96/github.png" alt="GitHub Actions" className="h-6 w-6" />,
    ],
  },
  {
    title: "CI/CD & Automation",
    description: "Automating build, test, and delivery pipelines end to end.",
    logos: [
      <img key="jenkins" src="https://img.icons8.com/color/96/jenkins.png" alt="Jenkins" className="h-8 w-8" />,
      <img key="gitlab" src="https://img.icons8.com/color/96/gitlab.png" alt="GitLab CI" className="h-6 w-6" />,
      <img key="python" src="https://img.icons8.com/color/96/python.png" alt="Python" className="h-6 w-6" />,
      <img key="bash" src="https://img.icons8.com/plasticine/96/bash.png" alt="Bash" className="h-8 w-8" />,
      <img key="nodejs" src="https://img.icons8.com/color/96/nodejs.png" alt="Node.js" className="h-6 w-6" />,
    ],
  },
  {
    title: "Monitoring & Observability",
    description: "Full-stack observability across metrics, logs, and distributed traces.",
    logos: [
      <img key="prometheus" src="https://img.icons8.com/color/96/prometheus-app.png" alt="Prometheus" className="h-6 w-6" />,
      <img key="grafana" src="https://img.icons8.com/color/96/grafana.png" alt="Grafana" className="h-6 w-6" />,
      <img key="elasticsearch" src="https://img.icons8.com/color/96/elasticsearch.png" alt="Elasticsearch" className="h-8 w-8" />,
      <img key="cloudwatch" src="https://img.icons8.com/nolan/96/amazon-web-services.png" alt="CloudWatch" className="h-6 w-6" />,
      <img key="datadog" src="https://img.icons8.com/color/96/datadog.png" alt="Datadog" className="h-6 w-6" />,
    ],
  },
  {
    title: "Security & Compliance",
    description: "Embedding security into infrastructure and the full delivery lifecycle.",
    logos: [
      <img key="vault" src="https://img.icons8.com/color/96/hashicorp-vault.png" alt="HashiCorp Vault" className="h-6 w-6" />,
      <img key="sonarqube" src="https://img.icons8.com/color/96/sonarqube.png" alt="SonarQube" className="h-6 w-6" />,
      <img key="postgresql" src="https://img.icons8.com/external-tal-revivo-shadow-tal-revivo/24/external-postgre-sql-a-free-and-open-source-relational-database-management-system-logo-shadow-tal-revivo.png" alt="PostgreSQL" className="h-6 w-6" />,
      <img key="firebase" src="https://img.icons8.com/color/96/firebase.png" alt="Firebase" className="h-8 w-8" />,
      <img key="copilot" src="https://img.icons8.com/fluency/96/github-copilot.png" alt="GitHub Copilot" className="h-6 w-6" />,
    ],
  },
];
