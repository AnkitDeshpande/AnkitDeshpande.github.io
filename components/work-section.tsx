import Link from "next/link";
import { ArrowUpRight } from "@/components/icons";
import { ProjectCard } from "@/components/project-card";
import { SectionHeader } from "@/components/section-header";
import { portfolioProjects } from "@/lib/projects";

export function WorkSection() {
  return (
    <section className="panel" id="work" aria-labelledby="work-title">
      <SectionHeader
        id="work-title"
        marker="02"
        eyebrow="Selected work"
        title="Work that holds up in real use."
        description="Streaming apps, booking systems, storefronts, and backend utilities — open a case study where available for the constraint, the fix, and the code behind it."
        action={
          <Link href="/projects" className="section-action">
            All projects
            <span className="round-btn"><ArrowUpRight /></span>
          </Link>
        }
      />
      <div className="grid-auto">
        {portfolioProjects.map((project, index) => (
          <ProjectCard key={project.slug} project={project} index={index} />
        ))}
      </div>
    </section>
  );
}
