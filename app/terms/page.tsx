import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "@/components/icons";
import { SectionHeader } from "@/components/section-header";
import { externalLinkProps, siteConfig, socialLinks } from "@/lib/site";

export const metadata: Metadata = {
  title: "Terms of Service",
  description: "Terms governing use of this portfolio website.",
};

export default function TermsPage() {
  return (
    <div className="container page-shell">
      <section className="panel" aria-labelledby="terms-title">
        <SectionHeader
          id="terms-title"
          marker="!"
          eyebrow="Legal"
          title="Terms of Service"
          description={`Last updated: ${new Date().getFullYear()}. By using this site, you agree to the terms below.`}
          action={
            <Link href="/" className="section-action">
              Back home
              <span className="round-btn"><ArrowUpRight /></span>
            </Link>
          }
        />

        <div className="prose legal-prose">
          <h2>Acceptance</h2>
          <p>
            These Terms govern your use of the portfolio website operated by {siteConfig.name}. If you do not agree with them, please do not use the site.
          </p>

          <h2>Allowed use</h2>
          <p>
            You may read, share links to, and reference this site for personal, educational, or professional purposes. You may not scrape it at scale, misrepresent my work, or use its content in a way that implies endorsement.
          </p>

          <h2>Intellectual property</h2>
          <p>
            Original writing, design, and code on this site belong to {siteConfig.name}. Linked project repositories may have their own licenses; check each repository before reusing code.
          </p>

          <h2>External links</h2>
          <p>
            Links to GitHub, LinkedIn, YouTube, deployed demos, and other sites are provided for convenience. I do not control those sites and am not responsible for their content or practices.
          </p>

          <h2>No warranty</h2>
          <p>
            Portfolio content is provided “as is.” I aim for accuracy, but project details and links may change. Nothing on this site constitutes a guarantee of future performance or availability.
          </p>

          <h2>Changes</h2>
          <p>
            These terms may be updated. The current version is always the one published on this page.
          </p>

          <h2>Contact</h2>
          <p>
            Questions about these terms can be sent to{" "}
            <a href={socialLinks.email} {...externalLinkProps(socialLinks.email)}>{siteConfig.email}</a>.
          </p>
        </div>
      </section>
    </div>
  );
}
