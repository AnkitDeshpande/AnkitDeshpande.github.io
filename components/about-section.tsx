import Link from "next/link";
import { ArrowUpRight, Briefcase, GraduationCap, MapPin } from "@/components/icons";
import { SectionHeader } from "@/components/section-header";
import { experience } from "@/lib/experience";
import { externalLinkProps, siteConfig, socialLinks } from "@/lib/site";

const stats = [
  { value: "07", label: "Shipped projects" },
  { value: "40%", label: "Lower p95 latency" },
  { value: "99.9%", label: "Peak-season uptime" },
];

export function AboutSection() {
  return (
    <section className="panel" id="about" aria-labelledby="about-title">
      <SectionHeader
        id="about-title"
        marker="03"
        eyebrow="About me"
        title="Backend engineer, product thinker, pirate of the codebase."
        description="I like systems with clear boundaries, fast feedback loops, and documentation that survives contact with production."
      />

      <div className="about-grid">
        <div className="about-copy prose">
          <p className="about-lead">
            I’m a software engineer based in {siteConfig.location}. My main work is in Java and Spring Boot, but I happily cross into React, TypeScript, and infrastructure when the problem calls for it.
          </p>
          <p>
            The through-line in my projects is simple: understand the failure modes first. That means idempotent payments, honest caches, sensible locks, observability that answers questions, and interfaces that don’t hide what the system is doing.
          </p>
          <p>
            Outside work, I write about system design, mentor newer engineers, and build small tools that scratch a very specific itch.
          </p>

          <div className="about-stats" aria-label="Career highlights">
            {stats.map((stat) => (
              <div className="about-stat" key={stat.label}>
                <strong>{stat.value}</strong>
                <span className="label">{stat.label}</span>
              </div>
            ))}
          </div>

          <div className="about-actions">
            <a className="btn btn-primary btn-with-icon" href={siteConfig.resumeUrl} aria-label="Download resume (PDF)">
              Download résumé
              <span className="btn-icon"><ArrowUpRight /></span>
            </a>
            <a className="btn btn-secondary" href={socialLinks.linkedin} {...externalLinkProps(socialLinks.linkedin)}>
              LinkedIn
            </a>
          </div>
        </div>

        <div className="about-timeline timeline" aria-label="Experience and education timeline">
          {experience.map((item) => (
            <article className="timeline-item" key={`${item.company}-${item.period}`}>
              <span className="timeline-year">{item.period}</span>
              <div className="timeline-body">
                <h3 className="timeline-role">{item.role}</h3>
                <p className="timeline-place">
                  {item.type === "work" ? <Briefcase /> : <GraduationCap />}
                  {item.company} · <MapPin /> {item.location}
                </p>
                <p className="timeline-note">{item.description[0]}</p>
                <div className="timeline-tech">
                  {item.technologies.slice(0, 4).map((tech) => (
                    <span className="tag" key={tech}>{tech}</span>
                  ))}
                </div>
              </div>
            </article>
          ))}
          <Link href="/about" className="section-action timeline-more">
            Full journey
            <span className="round-btn"><ArrowUpRight /></span>
          </Link>
        </div>
      </div>
    </section>
  );
}
