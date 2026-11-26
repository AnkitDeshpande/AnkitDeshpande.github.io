import Link from "next/link";
import { ArrowUpRight } from "@/components/icons";
import { Marker } from "@/components/section-header";

export default function NotFound() {
  return (
    <div className="container page-shell">
      <section className="panel not-found" aria-labelledby="not-found-title">
        <div className="not-found-marker"><Marker label="404" /></div>
        <p className="label eyebrow">Route not found</p>
        <h1 id="not-found-title">This page took a different bus.</h1>
        <p>The link may be old, or the case study may have moved. The homepage is still exactly where you left it.</p>
        <div className="hero-actions">
          <Link href="/" className="btn btn-primary btn-with-icon">
            Back home
            <span className="btn-icon"><ArrowUpRight /></span>
          </Link>
          <Link href="/projects" className="btn btn-secondary">See all projects</Link>
        </div>
      </section>
    </div>
  );
}
