import Link from "next/link";
import type { ReactNode } from "react";
import { ArrowUpRight } from "@/components/icons";
import { SectionHeader } from "@/components/section-header";
import { getSkillCategories, getSkillsByCategory, type SkillEvidence } from "@/lib/skills";
import { externalLinkProps } from "@/lib/site";

function EvidenceLink({ evidence }: { evidence: SkillEvidence }): ReactNode {
  if (!evidence.url) return <span className="skill-evidence">{evidence.title}</span>;

  if (evidence.url.startsWith("/")) {
    return (
      <Link className="skill-evidence" href={evidence.url}>
        {evidence.title}
        <ArrowUpRight />
      </Link>
    );
  }

  return (
    <a className="skill-evidence" href={evidence.url} {...externalLinkProps(evidence.url)}>
      {evidence.title}
      <ArrowUpRight />
    </a>
  );
}

export function StackSection() {
  const categories = getSkillCategories();
  const grouped = getSkillsByCategory();

  return (
    <section className="panel" id="stack" aria-labelledby="stack-title">
      <SectionHeader
        id="stack-title"
        marker="04"
        eyebrow="Stack & evidence"
        title="Tools I reach for, backed by work I’ve shipped."
        description="No logo soup. Every skill below is tied to a project, certification, or talk where I actually used it."
      />

      <div className="stack-grid">
        {categories.map((category) => (
          <article className="skill-group" key={category}>
            <div className="skill-group-head">
              <h3 className="skill-group-title">{category}</h3>
              <p className="skill-group-note">{grouped[category].length} tools in rotation</p>
            </div>
            <div className="skill-tags">
              {grouped[category].map((skill) => (
                <span className="skill-tag" key={skill.name} title={skill.description}>
                  {skill.name}
                  <span className="skill-years">{skill.years}y</span>
                </span>
              ))}
            </div>
            <div className="skill-group-evidence">
              {grouped[category].flatMap((skill) => skill.evidence).slice(0, 2).map((evidence) => (
                <EvidenceLink key={`${evidence.title}-${evidence.url ?? ""}`} evidence={evidence} />
              ))}
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
