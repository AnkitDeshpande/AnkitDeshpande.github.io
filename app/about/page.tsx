import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight, Briefcase, GraduationCap, MapPin } from "@/components/icons";
import { SectionHeader } from "@/components/section-header";
import { experience } from "@/lib/experience";
import { siteConfig } from "@/lib/site";

export const metadata: Metadata = {
  title: "About",
  description: `The full experience and education timeline for ${siteConfig.name}.`,
};

export default function AboutPage() {
  return (
    <div className="container page-shell">
      <section className="panel" aria-labelledby="about-page-title">
        <SectionHeader
          id="about-page-title"
          marker="03"
          eyebrow="Full journey"
          title="From diploma to distributed systems."
          description="A factual timeline of the roles, training, and projects that shaped how I engineer software."
          action={
            <Link href="/#about" className="section-action">
              Back to home
              <span className="round-btn"><ArrowUpRight /></span>
            </Link>
          }
        />

        <div className="about-page-intro prose">
          <p>
            I started with C and PHP in a small IT diploma program, spent three years in a full-stack engineering bootcamp, then moved into professional backend work with Java and Spring Boot. The constant has been liking hard problems more than easy answers.
          </p>
          <p>
            I’m currently based in {siteConfig.location} and open to remote engineering roles and architecture consulting.
          </p>
        </div>

        <div className="timeline timeline-full">
          {experience.map((item) => (
            <article className="timeline-item" key={`${item.company}-${item.period}`}>
              <span className="timeline-year">{item.period}</span>
              <div className="timeline-body">
                <h2 className="timeline-role">{item.role}</h2>
                <p className="timeline-place">
                  {item.type === "work" ? <Briefcase /> : <GraduationCap />}
                  {item.company} · <MapPin /> {item.location}
                </p>
                <ul className="timeline-detail">
                  {item.description.map((line) => <li key={line}>{line}</li>)}
                </ul>
                <div className="timeline-tech">
                  {item.technologies.map((tech) => (
                    <span className="tag" key={tech}>{tech}</span>
                  ))}
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}
