import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Github } from "@/components/icons";
import type { Project } from "@/lib/projects";
import { externalLinkProps } from "@/lib/site";

interface ProjectCardProps {
  project: Project;
  index: number;
}

function getInitials(title: string): string {
  return title
    .replace(/\([^)]*\)/g, "")
    .trim()
    .split(/\s+/)
    .map((word) => word[0])
    .filter(Boolean)
    .slice(0, 2)
    .join("")
    .toUpperCase();
}

export function ProjectCard({ project, index }: ProjectCardProps) {
  const allTech = project.tech.flatMap((group) => group.items);
  const primaryLink = project.links.live ?? project.links.demo ?? project.links.github;
  const repoLink = project.placeholder ? primaryLink : undefined;
  const caseHref = `/projects/${project.slug}`;
  const isRepoCard = Boolean(repoLink);
  const isSourceLink = Boolean(primaryLink?.includes("github.com"));
  const primaryLabel = isSourceLink
    ? `View ${project.title} source`
    : `Open ${project.title} demo`;

  const media = project.images.hero ? (
    <Image
      src={project.images.hero}
      alt={`${project.title} project image`}
      fill
      sizes="(max-width: 48rem) 100vw, (max-width: 64rem) 50vw, 33vw"
      priority={index < 3}
    />
  ) : (
    <span className="card-media-fallback" aria-hidden="true">
      <span>{project.placeholder ? "+" : getInitials(project.title)}</span>
    </span>
  );

  return (
    <article className={`card${project.placeholder ? " card-placeholder" : ""}`}>
      {isRepoCard ? (
        <div className="card-media">{media}</div>
      ) : (
        <Link
          className="card-media"
          href={caseHref}
          aria-label={`Open the ${project.title} case study`}
        >
          {media}
        </Link>
      )}

      <div className="card-body">
        <div className="card-meta">
          <span className="card-index">{String(index + 1).padStart(2, "0")}</span>
          <span className="label">{project.category}</span>
        </div>

        <h3 className="card-title">
          {repoLink ? (
            <a href={repoLink} {...externalLinkProps(repoLink)}>{project.title}</a>
          ) : (
            <Link href={caseHref}>{project.title}</Link>
          )}
        </h3>
        <p className="card-description">{project.summary}</p>

        <div className="card-tech" role="group" aria-label="Technology stack">
          {allTech.slice(0, 3).map((tech) => (
            <span className="tag" key={tech}>{tech}</span>
          ))}
          {allTech.length > 3 ? <span className="tag">+{allTech.length - 3}</span> : null}
        </div>

        <div className="card-footer">
          {repoLink ? (
            <a className="pill-link" href={repoLink} {...externalLinkProps(repoLink)}>
              View repositories
              <span className="round-btn"><ArrowUpRight /></span>
            </a>
          ) : (
            <>
              <Link className="pill-link" href={caseHref}>
                Case study
                <span className="round-btn"><ArrowUpRight /></span>
              </Link>
              {primaryLink ? (
                <a
                  className="round-btn"
                  href={primaryLink}
                  aria-label={primaryLabel}
                  {...externalLinkProps(primaryLink)}
                >
                  {isSourceLink ? <Github /> : <ArrowUpRight />}
                </a>
              ) : null}
            </>
          )}
        </div>
      </div>
    </article>
  );
}
