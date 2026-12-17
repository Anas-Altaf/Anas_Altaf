import React from "react";
import { InfiniteSlider } from "./ui/infinite-slider";

const logos = [
  "https://img.icons8.com/nolan/96/amazon-web-services.png",
  "https://img.icons8.com/color/96/terraform.png",
  "https://img.icons8.com/color/96/kubernetes.png",
  "https://img.icons8.com/fluency/96/github.png",
  "https://img.icons8.com/color/96/grafana.png",
  "https://img.icons8.com/color/96/docker.png",
  "https://img.icons8.com/fluency/96/azure-1.png",
  "https://img.icons8.com/color/96/python.png",
  "https://img.icons8.com/color/96/ansible.png",
  "https://img.icons8.com/color/96/jenkins.png",
  "https://img.icons8.com/color/96/linux.png",
  "https://img.icons8.com/color/96/prometheus-app.png",
];

const InfiniteSliderPreview = () => (
  <div className="bg-[var(--p-surface)] border-y border-[var(--p-border)] py-8">
    <InfiniteSlider gap={32}>
      {logos.map((logo) => (
        <div
          key={logo}
          className="flex items-center justify-center p-4 rounded-xl bg-[var(--p-bg)] border border-[var(--p-border)] hover:border-[var(--p-hover)]/30 transition-colors"
        >
          <img src={logo} alt="tech logo" className="h-10 w-10 object-contain" />
        </div>
      ))}
    </InfiniteSlider>
  </div>
);

export default InfiniteSliderPreview;
