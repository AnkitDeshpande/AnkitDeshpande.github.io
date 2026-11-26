import { AboutSection } from "@/components/about-section";
import { ContactSection } from "@/components/contact-section";
import { Hero } from "@/components/hero";
import { MobileDock } from "@/components/mobile-dock";
import { StackSection } from "@/components/stack-section";
import { WorkSection } from "@/components/work-section";

export default function HomePage() {
  return (
    <div className="container section-stack">
      <Hero />
      <WorkSection />
      <AboutSection />
      <StackSection />
      <ContactSection />
      <MobileDock />
    </div>
  );
}
