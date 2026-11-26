"use client";

import { useEffect, useState } from "react";
import { navItems } from "@/lib/site";

export function useActiveSection(enabled: boolean): string {
  const [active, setActive] = useState<string>(enabled ? "home" : "");

  useEffect(() => {
    if (!enabled) {
      setActive("");
      return;
    }

    const sections = navItems
      .map((item) => document.getElementById(item.id))
      .filter((section): section is HTMLElement => section !== null);

    if (sections.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];

        if (visible) setActive(visible.target.id);
      },
      { rootMargin: "-25% 0px -60% 0px", threshold: [0, 0.1, 0.5] },
    );

    for (const section of sections) observer.observe(section);
    return () => observer.disconnect();
  }, [enabled]);

  return active;
}
