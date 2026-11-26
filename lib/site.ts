export const siteConfig = {
  name: "Ankit Deshpande",
  role: "Java Backend Developer",
  title: "Java Backend Developer",
  description:
    "Ankit Deshpande is a Java backend developer who builds Spring and Spring Boot services, booking systems, e-commerce applications, and clean web interfaces.",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://ankitdeshpande.vercel.app",
  email: "ankitdeshpande1998@gmail.com",
  location: "Pune, Maharashtra, India",
  resumeUrl: "/Ankit-Deshpande-Resume.pdf",
} as const;

export const socialLinks = {
  github: "https://github.com/AnkitDeshpande",
  linkedin: "https://www.linkedin.com/in/ankit-deshpande/",
  leetcode: "https://leetcode.com/u/Ankitdeshpande/",
  youtube: "https://www.youtube.com/@ankitdeshpande",
  email: "mailto:ankitdeshpande1998@gmail.com",
} as const;

export const navItems = [
  { label: "Home", href: "/#home", id: "home" },
  { label: "Work", href: "/#work", id: "work" },
  { label: "About", href: "/#about", id: "about" },
  { label: "Stack", href: "/#stack", id: "stack" },
  { label: "Contact", href: "/#contact", id: "contact" },
] as const;

export function externalLinkProps(href: string) {
  if (href.startsWith("/") || href.startsWith("#")) return {};
  return { target: "_blank", rel: "noopener noreferrer" } as const;
}
