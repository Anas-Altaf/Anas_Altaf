import { SectionHeader } from "@/components/ui/section-header";
import { Timeline } from "@/components/ui/timeline";
import { experience } from "@/data/experience-data";

export function ExperienceSection() {
  return (
    <section className="w-full py-24 px-6" style={{ backgroundColor: "var(--p-surface)" }}>
      <div className="max-w-6xl mx-auto">
        <SectionHeader label="Background" title="Work Experience" align="left" />
      </div>
      <Timeline data={experience} />
    </section>
  );
}
