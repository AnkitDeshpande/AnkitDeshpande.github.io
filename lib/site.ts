export const siteConfig = {
  name: "Ankit Deshpande",
  role: "Software Engineer",
  title: "Backend Engineer",
  description:
    "Ankit Deshpande is a software engineer building reliable backends, sharp interfaces, and products that hold up under real traffic.",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://ankitdeshpande.vercel.app",
  email: "ankitdeshpande1998@gmail.com",
  location: "Bengaluru, India",
  resumeUrl: "/Ankit-Deshpande-Resume.pdf",
} as const;

export const socialLinks = {
  github: "https://github.com/AnkitDeshpande",
  linkedin: "https://www.linkedin.com/in/ankit-deshpande-54089221b/",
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
