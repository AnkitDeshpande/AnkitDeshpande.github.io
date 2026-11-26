import Link from "next/link";
import { ArrowUpRight } from "@/components/icons";
import { ProjectCard } from "@/components/project-card";
import { SectionHeader } from "@/components/section-header";
import { projects } from "@/lib/projects";

export function WorkSection() {
  return (
    <section className="panel" id="work" aria-labelledby="work-title">
      <SectionHeader
        id="work-title"
        marker="02"
        eyebrow="Selected work"
        title="Seven projects. Real constraints. Real outcomes."
        description="From high-throughput booking systems to a hand-rolled game loop — each case study explains the problem, the trade-offs, and what shipped."
        action={
          <Link href="/projects" className="section-action">
            All projects
            <span className="round-btn"><ArrowUpRight /></span>
          </Link>
        }
      />
      <div className="grid-auto">
        {projects.map((project, index) => (
          <ProjectCard key={project.slug} project={project} index={index} />
        ))}
      </div>
    </section>
  );
}
