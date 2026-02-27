import PageTransition from "../components/PageTransition";
import AboutSection from "../components/AboutSection";
import ProcessSection from "../components/ProcessSection";
import ServicesSection from "../components/ServicesSection";

export default function Studio() {
  return (
    <PageTransition className="pt-32">
      <div className="px-6 md:px-12 max-w-7xl mx-auto mb-12">
        <h1 className="font-display text-[12vw] md:text-[8vw] leading-none font-bold tracking-tighter uppercase">
          The<br/>Studio
        </h1>
      </div>
      <AboutSection />
      <ProcessSection />
      <ServicesSection />
    </PageTransition>
  );
}
