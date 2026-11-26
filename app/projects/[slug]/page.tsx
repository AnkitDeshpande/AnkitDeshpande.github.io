import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowUpRight, Github, Mail } from "@/components/icons";
import { Marker } from "@/components/section-header";
import { getProject, getProjectSlugs, projects } from "@/lib/projects";
import { externalLinkProps, siteConfig, socialLinks } from "@/lib/site";

interface ProjectPageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return getProjectSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: ProjectPageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) return { title: "Case study not found" };

  return {
    title: `${project.title} — Case Study`,
    description: project.summary,
    openGraph: {
      title: `${project.title} — Case Study`,
      description: project.summary,
      images: [{ url: project.images.hero }],
    },
  };
}

export default async function ProjectPage({ params }: ProjectPageProps) {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) notFound();

  const index = projects.findIndex((item) => item.slug === project.slug);
  const previous = projects[(index - 1 + projects.length) % projects.length];
  const next = projects[(index + 1) % projects.length];
  const allTech = project.tech.flatMap((group) => group.items);

  const links = [
    project.links.live ? { label: "Live site", href: project.links.live, icon: ArrowUpRight } : null,
    project.links.demo ? { label: "Demo video", href: project.links.demo, icon: ArrowUpRight } : null,
    project.links.github ? { label: "Source code", href: project.links.github, icon: Github } : null,
  ].filter((link): link is { label: string; href: string; icon: typeof ArrowUpRight } => link !== null);

  return (
    <div className="container case-shell">
      <article className="case-page">
        <header className="case-hero">
          <div className="case-hero-marker">
            <Marker label={String(index + 1).padStart(2, "0")} />
          </div>
          <div className="case-hero-copy">
            <p className="label eyebrow">Case study · {siteConfig.name}</p>
            <h1>{project.title}</h1>
            <p className="case-summary">{project.summary}</p>
            <dl className="case-facts">
              <div>
                <dt className="label">Role</dt>
                <dd>{project.role}</dd>
              </div>
              <div>
                <dt className="label">Team</dt>
                <dd>{project.teamSize === 1 ? "Solo" : `${project.teamSize} people`}</dd>
              </div>
              <div>
                <dt className="label">Timeline</dt>
                <dd>{project.duration}</dd>
              </div>
            </dl>
            <div className="case-actions">
              {links.map(({ label, href, icon: Icon }) => (
                <a className="btn btn-primary btn-with-icon" href={href} key={href} {...externalLinkProps(href)}>
                  {label}
                  <span className="btn-icon"><Icon /></span>
                </a>
              ))}
              <Link className="btn btn-secondary" href="/#work">Back to work</Link>
            </div>
          </div>
        </header>

        <figure className="case-figure">
          <Image
            src={project.images.hero}
            alt={`${project.title} interface`}
            width={1600}
            height={900}
            sizes="(max-width: 72rem) 100vw, 72rem"
            priority
          />
          <figcaption className="label">{project.title} · product view</figcaption>
        </figure>

        <div className="case-grid">
          <div className="case-main prose">
            <section className="case-section">
              <h2>The problem</h2>
              <p>{project.problem}</p>
            </section>
            <section className="case-section">
              <h2>The solution</h2>
              <p>{project.solution}</p>
            </section>
            <section className="case-section">
              <h2>What made it hard</h2>
              <ul>
                {project.challenges.map((challenge) => <li key={challenge}>{challenge}</li>)}
              </ul>
            </section>
            <section className="case-section">
              <h2>Outcomes</h2>
              <ul>
                {project.outcomes.map((outcome) => <li key={outcome}>{outcome}</li>)}
              </ul>
            </section>
            {project.architecture ? (
              <section className="case-section">
                <h2>Architecture sketch</h2>
                <pre className="case-architecture">{project.architecture}</pre>
              </section>
            ) : null}
          </div>

          <aside className="case-sidebar" aria-label="Project details">
            <div className="case-side-card">
              <h2 className="label">Tech stack</h2>
              <div className="case-tech-groups">
                {project.tech.map((group) => (
                  <div key={group.category}>
                    <h3 className="label">{group.category}</h3>
                    <p>{group.items.join(" · ")}</p>
                  </div>
                ))}
              </div>
            </div>
            <div className="case-side-card">
              <h2 className="label">Quick facts</h2>
              <p>{allTech.length} technologies used across {project.tech.length} layers.</p>
              <a className="skill-evidence" href={socialLinks.email} {...externalLinkProps(socialLinks.email)}>
                Ask me about this project
                <Mail />
              </a>
            </div>
          </aside>
        </div>

        <nav className="case-nav" aria-label="Other case studies">
          <Link href={`/projects/${previous.slug}`} className="case-nav-link">
            <span className="label">Previous</span>
            <strong>{previous.title}</strong>
          </Link>
          <Link href={`/projects/${next.slug}`} className="case-nav-link align-end">
            <span className="label">Next</span>
            <strong>{next.title}</strong>
          </Link>
        </nav>
      </article>
    </div>
  );
}
