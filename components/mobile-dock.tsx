"use client";

import Link from "next/link";
import { Briefcase, GraduationCap, Home, Layers, Mail } from "@/components/icons";
import { useActiveSection } from "@/components/useActiveSection";
import { navItems } from "@/lib/site";

const iconMap = {
  home: Home,
  work: Briefcase,
  about: GraduationCap,
  stack: Layers,
  contact: Mail,
} as const;

export function MobileDock() {
  const active = useActiveSection(true);

  return (
    <nav className="dock" aria-label="Section quick navigation">
      <p className="dock-caption label">Navigate</p>
      <ul className="dock-list">
        {navItems.map((item) => {
          const Icon = iconMap[item.id];
          return (
            <li key={item.id}>
              <Link
                href={item.href}
                className="dock-link"
                aria-current={active === item.id ? "true" : undefined}
              >
                <Icon className="dock-icon" />
                <span className="dock-text">{item.label}</span>
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
