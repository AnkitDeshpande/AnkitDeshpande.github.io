import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Github } from "@/components/icons";
import type { Project } from "@/lib/projects";
import { externalLinkProps } from "@/lib/site";

interface ProjectCardProps {
  project: Project;
  index: number;
}

export function ProjectCard({ project, index }: ProjectCardProps) {
  const allTech = project.tech.flatMap((group) => group.items);
  const primaryLink = project.links.live ?? project.links.demo ?? project.links.github;

  return (
    <article className="card">
      <Link
        href={`/projects/${project.slug}`}
        className="card-media"
        aria-label={`Open the ${project.title} case study`}
      >
        <Image
          src={project.images.hero}
          alt={`Technology-themed visual for ${project.title}`}
          fill
          sizes="(max-width: 48rem) 100vw, (max-width: 64rem) 50vw, 33vw"
          priority={index < 3}
        />
      </Link>

      <div className="card-body">
        <div className="card-meta">
          <span className="card-index">{String(index + 1).padStart(2, "0")}</span>
          <span className="label">{project.category}</span>
        </div>

        <h3 className="card-title">
          <Link href={`/projects/${project.slug}`}>{project.title}</Link>
        </h3>
        <p className="card-description">{project.summary}</p>

        <div className="card-tech" aria-label="Technology stack">
          {allTech.slice(0, 3).map((tech) => (
            <span className="tag" key={tech}>{tech}</span>
          ))}
          {allTech.length > 3 ? <span className="tag">+{allTech.length - 3}</span> : null}
        </div>

        <div className="card-footer">
          <Link className="pill-link" href={`/projects/${project.slug}`}>
            Case study
            <span className="round-btn"><ArrowUpRight /></span>
          </Link>
          {primaryLink ? (
            <a
              className="round-btn"
              href={primaryLink}
              aria-label={primaryLink.includes("github.com") ? `View ${project.title} source` : `Open ${project.title} demo`}
              {...externalLinkProps(primaryLink)}
            >
              {primaryLink.includes("github.com") ? <Github /> : <ArrowUpRight />}
            </a>
          ) : null}
        </div>
      </div>
    </article>
  );
}
