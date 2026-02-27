import PageTransition from "../components/PageTransition";
import Hero from "../components/Hero";
import AboutSection from "../components/AboutSection";
import SkillsMarquee from "../components/SkillsMarquee";
import FeaturedProjects from "../components/FeaturedProjects";
import ProcessSection from "../components/ProcessSection";
import ServicesSection from "../components/ServicesSection";

export default function Home() {
  return (
    <PageTransition>
      <Hero />
      <AboutSection />
      <SkillsMarquee />
      <FeaturedProjects />
      <ProcessSection />
      <ServicesSection />
    </PageTransition>
  );
}
