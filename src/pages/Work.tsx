import PageTransition from "../components/PageTransition";
import FeaturedProjects from "../components/FeaturedProjects";

export default function Work() {
  return (
    <PageTransition className="pt-32">
      <div className="px-6 md:px-12 max-w-7xl mx-auto mb-12">
        <h1 className="font-display text-[12vw] md:text-[8vw] leading-none font-bold tracking-tighter uppercase">
          Selected<br/>Works
        </h1>
      </div>
      <FeaturedProjects />
    </PageTransition>
  );
}
