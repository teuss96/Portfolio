import ParallaxDemo from "@/demos/default";
import { NavBarDemo } from "@/demos/tubelight-navbar";
import { AboutSection } from "@/components/sections/about-section";
import { ContactSection } from "@/components/sections/contact-section";
import { ProjectsShowcase } from "@/components/sections/projects-showcase";

export default function Home() {
  return (
    <main className="relative overflow-x-hidden">
      <NavBarDemo />
      <ParallaxDemo />
      <AboutSection />
      <ProjectsShowcase />
      <ContactSection />
    </main>
  );
}
