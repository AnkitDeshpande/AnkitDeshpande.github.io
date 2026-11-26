import type { ReactNode } from "react";

export function Marker({ label }: { label: string }) {
  return (
    <div className="marker" aria-hidden="true">
      <span className="marker-tile">{label}</span>
      <span className="marker-dots">
        <span />
        <span />
        <span />
      </span>
      <span className="marker-light" />
    </div>
  );
}

interface SectionHeaderProps {
  id: string;
  marker: string;
  eyebrow: string;
  title: string;
  description?: string;
  action?: ReactNode;
}

export function SectionHeader({
  id,
  marker,
  eyebrow,
  title,
  description,
  action,
}: SectionHeaderProps) {
  return (
    <div className="section-header has-marker">
      <div className="header-marker">
        <Marker label={marker} />
      </div>
      <div className="header-text">
        <p className="label eyebrow">{eyebrow}</p>
        <h2 id={id} className="section-title">{title}</h2>
        {description ? <p className="section-description">{description}</p> : null}
      </div>
      {action}
    </div>
  );
}
