import { Briefcase, GraduationCap } from "@/components/icons";
import type { ExperienceItem } from "@/lib/experience";

interface ExperienceTimelineProps {
  items: ExperienceItem[];
  className?: string;
  label?: string;
}

export function ExperienceTimeline({
  items,
  className = "",
  label = "Experience timeline",
}: ExperienceTimelineProps) {
  return (
    <div className={`timeline ${className}`.trim()} role="group" aria-label={label}>
      {items.map((item) => (
        <article className="timeline-item" key={`${item.company}-${item.period}`}>
          <span className="timeline-year">{item.period}</span>
          <div className="timeline-body">
            <h4 className="timeline-role">{item.role}</h4>
            <p className="timeline-place">
              {item.type === "work" ? <Briefcase /> : <GraduationCap />}
              {item.company}
            </p>
            <ul className="timeline-detail">
              {item.description.map((line) => <li key={line}>{line}</li>)}
            </ul>
            {item.technologies.length ? (
              <div className="timeline-tech">
                {item.technologies.map((tech) => (
                  <span className="tag" key={tech}>{tech}</span>
                ))}
              </div>
            ) : null}
          </div>
        </article>
      ))}
    </div>
  );
}
