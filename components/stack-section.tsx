import Link from "next/link";
import type { ComponentType, ReactNode } from "react";
import {
  ArrowUpRight,
  Cloud,
  Database,
  GraduationCap,
  Layers,
  Server,
  Wrench,
  techIcons,
  type IconProps,
} from "@/components/icons";
import { PublicStats } from "@/components/public-stats";
import { SectionHeader } from "@/components/section-header";
import { getSkillCategories, getSkillsByCategory, type SkillEvidence } from "@/lib/skills";
import { externalLinkProps } from "@/lib/site";

const categoryIcons: Record<string, ComponentType<IconProps>> = {
  Frontend: Layers,
  Backend: Server,
  Data: Database,
  "Cloud & services": Cloud,
  "Tools & workflow": Wrench,
  Fundamentals: GraduationCap,
};

function EvidenceLink({ evidence }: { evidence: SkillEvidence }): ReactNode {
  if (!evidence.url) return <span className="skill-evidence">{evidence.title}</span>;

  if (evidence.url.startsWith("/")) {
    return (
      <Link className="skill-evidence" href={evidence.url}>
        {evidence.title}
        <ArrowUpRight className="evidence-arrow" />
      </Link>
    );
  }

  return (
    <a className="skill-evidence" href={evidence.url} {...externalLinkProps(evidence.url)}>
      {evidence.title}
      <ArrowUpRight className="evidence-arrow" />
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
        eyebrow="Stack"
        title="Tools I’ve used, tied to real work."
        description="Grouped by frontend, backend, data, cloud services, tools, and fundamentals — with project evidence where relevant."
      />

      <div className="stack-grid">
        {categories.map((category) => {
          const CategoryIcon = categoryIcons[category] ?? Layers;
          const categorySkills = grouped[category] ?? [];

          return (
            <article className="skill-group" key={category}>
              <div className="skill-group-head">
                <span className="skill-group-icon" aria-hidden="true"><CategoryIcon /></span>
                <div>
                  <h3 className="skill-group-title">{category}</h3>
                  <p className="skill-group-note">{categorySkills.length} skills</p>
                </div>
              </div>
              <div className="skill-tags">
                {categorySkills.map((skill) => {
                  const SkillIcon = techIcons[skill.icon] ?? Layers;
                  return (
                    <span className="skill-tag" key={skill.name} title={skill.description}>
                      <SkillIcon className="skill-tag-icon" />
                      <span className="skill-tag-name">{skill.name}</span>
                      {skill.level ? <span className="skill-years">{skill.level}</span> : null}
                    </span>
                  );
                })}
              </div>
              <div className="skill-group-evidence">
                {categorySkills
                  .flatMap((skill, skillIndex) =>
                    skill.evidence.map((evidence, evidenceIndex) => ({
                      evidence,
                      key: `${category}-${skillIndex}-${skill.name}-${evidenceIndex}-${evidence.title}-${evidence.url ?? ""}`,
                    })),
                  )
                  .slice(0, 2)
                  .map(({ evidence, key }) => (
                    <EvidenceLink key={key} evidence={evidence} />
                  ))}
              </div>
            </article>
          );
        })}
      </div>

      <PublicStats />
    </section>
  );
}
