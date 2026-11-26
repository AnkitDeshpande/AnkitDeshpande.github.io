import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "@/components/icons";
import { ExperienceTimeline } from "@/components/experience-timeline";
import { SectionHeader } from "@/components/section-header";
import { education, workExperience } from "@/lib/experience";
import { siteConfig } from "@/lib/site";

export const metadata: Metadata = {
  title: "About",
  description: `The work experience and education behind ${siteConfig.name}.`,
};

export default function AboutPage() {
  return (
    <div className="container page-shell">
      <section className="panel" aria-labelledby="about-page-title">
        <SectionHeader
          id="about-page-title"
          marker="03"
          eyebrow="My journey"
          title="From diploma to Java backend work."
          description="A factual timeline of the roles, training, and education behind this work."
          action={
            <Link href="/#about" className="section-action">
              Back to home
              <span className="round-btn"><ArrowUpRight /></span>
            </Link>
          }
        />

        <div className="about-page-intro prose">
          <p>
            I started with a diploma in Information Technology, moved through full-stack web development training at Masai School, and then worked as a software engineer with Agile Soft Systems. The constant has been liking hard problems more than easy answers.
          </p>
          <p>
            I’m based in {siteConfig.location}. The projects on this site cover streaming apps, booking systems, storefronts, e-commerce, and AI utilities.
          </p>
        </div>

        <div className="about-page-timelines">
          <section className="timeline-group" aria-labelledby="work-experience-title">
            <h3 className="timeline-group-title" id="work-experience-title">Work experience</h3>
            <ExperienceTimeline
              items={workExperience}
              className="timeline-full"
              label="Work experience"
            />
          </section>

          <section className="timeline-group" aria-labelledby="education-title">
            <h3 className="timeline-group-title" id="education-title">Education</h3>
            <ExperienceTimeline
              items={education}
              className="timeline-full"
              label="Education"
            />
          </section>
        </div>
      </section>
    </div>
  );
}
