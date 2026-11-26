import Image from "next/image";
import Link from "next/link";
import { ArrowDown, ArrowUpRight, Github, Linkedin, Mail } from "@/components/icons";
import { Marker } from "@/components/section-header";
import { externalLinkProps, siteConfig, socialLinks } from "@/lib/site";

export function Hero() {
  return (
    <section className="panel hero" id="home" aria-labelledby="hero-title">
      <div className="hero-content">
        <div className="hero-marker">
          <Marker label="01" />
        </div>
        <div className="hero-text">
          <p className="label hero-eyebrow">Software engineer · Bengaluru, India</p>
          <h1 id="hero-title" className="hero-title">
            I build systems that stay calm under pressure.
          </h1>
          <p className="hero-tagline">
            Java, Spring Boot, and cloud-native architecture — with an eye for the interface people actually touch.
          </p>
          <p className="hero-description">
            I’m Ankit Deshpande. I turn messy requirements into reliable services, clear case studies, and products that hold up in production.
          </p>
          <div className="hero-actions">
            <Link href="#work" className="btn btn-primary btn-with-icon">
              View my work
              <span className="btn-icon"><ArrowDown /></span>
            </Link>
            <a className="btn btn-secondary" href={siteConfig.resumeUrl} aria-label="Download resume (PDF)">
              Download résumé
            </a>
          </div>
          <div className="hero-social">
            <ul className="social-row" aria-label="Professional links">
              <li>
                <a className="social-link" href={socialLinks.github} aria-label="GitHub profile" {...externalLinkProps(socialLinks.github)}>
                  <Github />
                </a>
              </li>
              <li>
                <a className="social-link" href={socialLinks.linkedin} aria-label="LinkedIn profile" {...externalLinkProps(socialLinks.linkedin)}>
                  <Linkedin />
                </a>
              </li>
              <li>
                <a className="social-link" href={socialLinks.email} aria-label="Email Ankit" {...externalLinkProps(socialLinks.email)}>
                  <Mail />
                </a>
              </li>
            </ul>
          </div>
        </div>
      </div>

      <div className="hero-visual" aria-hidden="true">
        <svg className="hero-orbit" viewBox="0 0 400 400" role="presentation">
          <g className="spin">
            <ellipse className="orbit-line" cx="200" cy="200" rx="180" ry="92" transform="rotate(-18 200 200)" />
            <circle className="orbit-accent" cx="354" cy="142" r="5" />
          </g>
          <g className="spin-reverse">
            <ellipse className="orbit-faint" cx="200" cy="200" rx="160" ry="120" transform="rotate(32 200 200)" />
            <circle className="orbit-mute" cx="72" cy="252" r="3" />
          </g>
          <circle className="orbit-line" cx="200" cy="200" r="142" />
          <circle className="orbit-faint" cx="200" cy="200" r="108" />
          <circle className="orbit-accent orbit-dot" cx="200" cy="200" r="3" />
        </svg>
        <div className="hero-photo">
          <Image
            src="/images/profile/ankit-desktop.png"
            alt=""
            fill
            sizes="(min-width: 60rem) 15rem, 0px"
            priority
          />
        </div>
      </div>

      <div className="hero-mobile-portrait">
        <picture>
          <source media="(max-width: 47.99rem)" srcSet="/images/profile/ankit-mobile.png" />
          <img src="/images/profile/ankit-desktop.png" alt="Ankit Deshpande" />
        </picture>
        <span className="portrait-watermark" aria-hidden="true">Ankit Deshpande</span>
        <span className="portrait-corner" aria-hidden="true"><ArrowUpRight /></span>
      </div>
    </section>
  );
}
