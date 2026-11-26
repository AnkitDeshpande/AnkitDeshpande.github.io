import Link from "next/link";
import { Github, LeetCode, Linkedin, Youtube } from "@/components/icons";
import { externalLinkProps, siteConfig, socialLinks } from "@/lib/site";

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="container footer-inner">
        <p className="footer-copyright">
          © {new Date().getFullYear()} {siteConfig.name}. Built with Next.js and a lot of coffee.
        </p>

        <div className="footer-social" aria-label="Social links">
          <a className="social-link" href={socialLinks.github} aria-label="GitHub profile" {...externalLinkProps(socialLinks.github)}>
            <Github />
          </a>
          <a className="social-link" href={socialLinks.linkedin} aria-label="LinkedIn profile" {...externalLinkProps(socialLinks.linkedin)}>
            <Linkedin />
          </a>
          <a className="social-link" href={socialLinks.leetcode} aria-label="LeetCode profile" {...externalLinkProps(socialLinks.leetcode)}>
            <LeetCode />
          </a>
          <a className="social-link" href={socialLinks.youtube} aria-label="YouTube channel" {...externalLinkProps(socialLinks.youtube)}>
            <Youtube />
          </a>
        </div>

        <div className="footer-legal">
          <Link href="/privacy">Privacy</Link>
          <span aria-hidden="true">/</span>
          <Link href="/terms">Terms</Link>
          <span aria-hidden="true">/</span>
          <a
            href={siteConfig.resumeUrl}
            download="Ankit-Deshpande-Resume.pdf"
            aria-label="Download Ankit Deshpande's resume (PDF)"
          >
            Resume
          </a>
        </div>
      </div>
    </footer>
  );
}
