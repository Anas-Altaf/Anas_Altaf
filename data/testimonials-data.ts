export interface Testimonial {
  quote: string;
  name: string;
  designation: string;
  initials: string;
}

export const testimonials: Testimonial[] = [
  {
    quote:
      "Anas rebuilt our entire AWS infrastructure from the ground up. Our deployment frequency went from weekly to daily, and our on-call incidents dropped by 90%. Genuinely transformative work.",
    name: "Sarah Chen",
    designation: "CTO, FinStack Inc.",
    initials: "SC",
  },
  {
    quote:
      "The Terraform modules Anas built for us are still running flawlessly two years later. The documentation alone saved us weeks of onboarding time. Highly recommended.",
    name: "Marcus Reid",
    designation: "Engineering Lead, ScaleUp",
    initials: "MR",
  },
  {
    quote:
      "We brought Anas in for a cloud cost audit. He found $15k/month in savings in the first week. The EKS migration he led cut our AWS bill in half. Worth every penny.",
    name: "Aisha Jamali",
    designation: "VP Engineering, DataStream",
    initials: "AJ",
  },
];
