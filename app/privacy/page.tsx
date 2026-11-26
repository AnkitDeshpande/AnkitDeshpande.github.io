import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "@/components/icons";
import { SectionHeader } from "@/components/section-header";
import { externalLinkProps, siteConfig, socialLinks } from "@/lib/site";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: "How this portfolio handles the information you share with it.",
};

export default function PrivacyPage() {
  return (
    <div className="container page-shell">
      <section className="panel" aria-labelledby="privacy-title">
        <SectionHeader
          id="privacy-title"
          marker="!"
          eyebrow="Legal"
          title="Privacy Policy"
          description={`Last updated: ${new Date().getFullYear()}. This page explains what happens when you use ${siteConfig.name}’s portfolio.`}
          action={
            <Link href="/" className="section-action">
              Back home
              <span className="round-btn"><ArrowUpRight /></span>
            </Link>
          }
        />

        <div className="prose legal-prose">
          <h2>Information you provide</h2>
          <p>
            The contact form collects your name, email address, subject, and message so I can reply to you. I do not sell, rent, or share that information for marketing.
          </p>

          <h2>Cookies and analytics</h2>
          <p>
            This site does not use advertising cookies or third-party analytics trackers. A single local storage preference remembers your light or dark theme choice. Hosting infrastructure may log basic request metadata such as IP address and user agent for security and reliability.
          </p>

          <h2>Email delivery</h2>
          <p>
            When configured, contact form submissions are delivered through Resend. The message is sent to my inbox and is not used for any automated marketing sequence.
          </p>

          <h2>Retention</h2>
          <p>
            I keep contact messages only as long as needed to respond and maintain a record of the conversation. You can ask me to delete your message at any time.
          </p>

          <h2>Your choices</h2>
          <p>
            You can email me directly instead of using the form, clear your browser’s local storage to reset the theme preference, or ask for a copy or deletion of any message you sent.
          </p>

          <h2>Contact</h2>
          <p>
            Questions about this policy can be sent to{" "}
            <a href={socialLinks.email} {...externalLinkProps(socialLinks.email)}>{siteConfig.email}</a>.
          </p>
        </div>
      </section>
    </div>
  );
}
