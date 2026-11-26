import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "@/components/icons";
import { ProjectCard } from "@/components/project-card";
import { SectionHeader } from "@/components/section-header";
import { projects } from "@/lib/projects";

export const metadata: Metadata = {
  title: "Projects",
  description: "Seven full-stack case studies by Ankit Deshpande.",
};

export default function ProjectsPage() {
  return (
    <div className="container page-shell">
      <section className="panel" aria-labelledby="projects-title">
        <SectionHeader
          id="projects-title"
          marker="02"
          eyebrow="Project archive"
          title="Every case study, in one place."
          description="Seven projects with real problems, concrete trade-offs, and measurable outcomes."
          action={
            <Link href="/#work" className="section-action">
              Back to home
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
    </div>
  );
}
