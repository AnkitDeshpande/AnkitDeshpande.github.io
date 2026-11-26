import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "@/components/icons";
import { ExperienceTimeline } from "@/components/experience-timeline";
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
          title="From diploma to Java backend work."
          description="A factual timeline of the roles, training, and education listed on the original portfolio."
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
            I’m based in {siteConfig.location}. The projects on this site cover booking systems, storefronts, e-commerce, and a desktop game.
          </p>
        </div>

        <ExperienceTimeline items={experience} className="timeline-full" />
      </section>
    </div>
  );
}
