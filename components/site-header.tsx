"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Github, LeetCode, Linkedin, Mail, Moon, Sun } from "@/components/icons";
import { useActiveSection } from "@/components/useActiveSection";
import { navItems, siteConfig, socialLinks, externalLinkProps } from "@/lib/site";

export function SiteHeader() {
  const pathname = usePathname();
  const isHome = pathname === "/";
  const active = useActiveSection(isHome);

  function toggleTheme() {
    const root = document.documentElement;
    const next = root.dataset.theme === "dark" ? "light" : "dark";
    root.dataset.theme = next;
    try {
      localStorage.setItem("theme", next);
    } catch {
      // Browsers with storage disabled still get an in-memory theme switch.
    }
  }

  return (
    <header className="site-header">
      <div className="container">
        <div className="header-bar">
          <Link href="/#home" className="brand" aria-label={`${siteConfig.name}, home`}>
            <span className="brand-logo" aria-hidden="true">AD</span>
            <span className="brand-wordmark">
              <span className="brand-name label">{siteConfig.name}</span>
              <span className="brand-role label">{siteConfig.role}</span>
            </span>
          </Link>

          <nav className="header-nav" aria-label="Primary navigation">
            <ul className="nav-pill">
              {navItems.map((item) => (
                <li key={item.id}>
                  <Link
                    href={item.href}
                    className="nav-link"
                    aria-current={isHome && active === item.id ? "true" : undefined}
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className="header-end">
            <a
              className="social-link header-social"
              href={socialLinks.github}
              aria-label="GitHub profile"
              {...externalLinkProps(socialLinks.github)}
            >
              <Github />
            </a>
            <a
              className="social-link header-social"
              href={socialLinks.linkedin}
              aria-label="LinkedIn profile"
              {...externalLinkProps(socialLinks.linkedin)}
            >
              <Linkedin />
            </a>
            <a
              className="social-link header-social"
              href={socialLinks.leetcode}
              aria-label="LeetCode profile"
              {...externalLinkProps(socialLinks.leetcode)}
            >
              <LeetCode />
            </a>
            <a className="social-link header-social" href={socialLinks.email} aria-label="Email Ankit" {...externalLinkProps(socialLinks.email)}>
              <Mail />
            </a>
            <a
              className="btn btn-primary header-resume"
              href={siteConfig.resumeUrl}
              download="Ankit-Deshpande-Resume.pdf"
              aria-label="Download Ankit Deshpande's resume (PDF)"
            >
              Resume
            </a>
            <button
              type="button"
              className="theme-toggle"
              onClick={toggleTheme}
              aria-label="Toggle color theme"
            >
              <Sun className="toggle-sun" />
              <Moon className="toggle-moon" />
            </button>
          </div>
        </div>
      </div>
    </header>
  );
}
