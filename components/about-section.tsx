import Link from "next/link";
import { ArrowUpRight } from "@/components/icons";
import { ExperienceTimeline } from "@/components/experience-timeline";
import { SectionHeader } from "@/components/section-header";
import { education, workExperience } from "@/lib/experience";
import { projects } from "@/lib/projects";
import { externalLinkProps, siteConfig, socialLinks } from "@/lib/site";

const stats = [
  { value: String(projects.length), label: "Real projects" },
  { value: "1200+", label: "Coding hours" },
  { value: "06", label: "Skill areas" },
];

export function AboutSection() {
  return (
    <section className="panel" id="about" aria-labelledby="about-title">
      <SectionHeader
        id="about-title"
        marker="03"
        eyebrow="About me"
        title="Backend developer with full-stack roots."
        description="I started with HTML, CSS, and JavaScript, then moved into Java, Spring, Hibernate, and MySQL."
      />

      <div className="about-grid">
        <div className="about-copy prose">
          <p className="about-lead">
            I’m a Java backend developer based in {siteConfig.location}. My work centers on Spring, Spring Boot, Hibernate, and MySQL, and I also build the HTML, CSS, and JavaScript interfaces that go with it.
          </p>
          <p>
            Across this work I’ve handled booking flows, cart updates, authentication, session validation, payments, console tools, and web interfaces.
          </p>
          <p>
            I’ve worked in teams and on individual projects, and I keep practicing data structures and algorithms on LeetCode.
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
            <a
              className="btn btn-primary btn-with-icon"
              href={siteConfig.resumeUrl}
              download="Ankit-Deshpande-Resume.pdf"
              aria-label="Download Ankit Deshpande's resume (PDF)"
            >
              Resume
              <span className="btn-icon"><ArrowUpRight /></span>
            </a>
            <a className="btn btn-secondary" href={socialLinks.linkedin} {...externalLinkProps(socialLinks.linkedin)}>
              LinkedIn
            </a>
          </div>
        </div>

        <div className="about-timeline">
          <div className="timeline-group">
            <h3 className="timeline-group-title">Work experience</h3>
            <ExperienceTimeline
              items={workExperience.slice(0, 2)}
              label="Recent work experience"
            />
          </div>
          <div className="timeline-group">
            <h3 className="timeline-group-title">Education</h3>
            <ExperienceTimeline
              items={education.slice(0, 2)}
              label="Education highlights"
            />
          </div>
          <Link href="/about" className="section-action timeline-more">
            Full journey
            <span className="round-btn"><ArrowUpRight /></span>
          </Link>
        </div>
      </div>
    </section>
  );
}
