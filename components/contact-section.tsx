import { ArrowUpRight, Github, Linkedin, Mail, Youtube } from "@/components/icons";
import { ContactForm } from "@/components/contact-form";
import { SectionHeader } from "@/components/section-header";
import { externalLinkProps, siteConfig, socialLinks } from "@/lib/site";

const channels = [
  { label: "Email", href: socialLinks.email, icon: Mail },
  { label: "LinkedIn", href: socialLinks.linkedin, icon: Linkedin },
  { label: "GitHub", href: socialLinks.github, icon: Github },
  { label: "YouTube", href: socialLinks.youtube, icon: Youtube },
];

export function ContactSection() {
  return (
    <section className="panel" id="contact" aria-labelledby="contact-title">
      <SectionHeader
        id="contact-title"
        marker="05"
        eyebrow="Contact"
        title="Let’s build something that lasts."
        description="Backend-heavy projects, product engineering, architecture reviews, or a good system-design argument — I’m open to all of it."
      />

      <div className="contact-grid">
        <div className="reasons">
          <article className="reason good">
            <div className="reason-top">
              <span className="reason-icon" aria-hidden="true">✓</span>
              <h3 className="reason-title">Great fit</h3>
            </div>
            <p>Backend services, Java/Spring systems, API design, performance work, e-commerce, booking platforms, and full-stack slices where correctness matters.</p>
          </article>
          <article className="reason">
            <div className="reason-top">
              <span className="reason-icon" aria-hidden="true">×</span>
              <h3 className="reason-title">Not my lane</h3>
            </div>
            <p>Pure pixel-pushing, crypto speculation, unpaid “exposure” work, and projects whose main requirement is a deadline from last week.</p>
          </article>
          <article className="reason contact-location">
            <div className="reason-top">
              <span className="reason-icon" aria-hidden="true">⌖</span>
              <h3 className="reason-title">Based in {siteConfig.location}</h3>
            </div>
            <p>Comfortable with remote collaboration and overlapping time zones. Happy to travel for the right room.</p>
          </article>
        </div>

        <ContactForm />
      </div>

      <div className="channels" aria-label="Direct channels">
        {channels.map(({ label, href, icon: Icon }) => (
          <a className="pill-link" href={href} key={label} {...externalLinkProps(href)}>
            {label}
            <span className="round-btn"><Icon /></span>
          </a>
        ))}
        <a className="pill-link" href={siteConfig.resumeUrl}>
          Résumé
          <span className="round-btn"><ArrowUpRight /></span>
        </a>
      </div>
    </section>
  );
}
