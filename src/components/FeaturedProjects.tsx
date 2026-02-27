import React, { useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import HoverLink from "./HoverLink";

gsap.registerPlugin(ScrollTrigger);

const projects = [
  { id: 1, title: "Aura", category: "E-Commerce", year: "2025", image: "https://picsum.photos/seed/aura/800/600?grayscale" },
  { id: 2, title: "Nexus", category: "Web3 Platform", year: "2024", image: "https://picsum.photos/seed/nexus/800/600?grayscale" },
  { id: 3, title: "Lumina", category: "Portfolio", year: "2024", image: "https://picsum.photos/seed/lumina/800/600?grayscale" },
];

export default function FeaturedProjects() {
  const container = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    gsap.utils.toArray<HTMLElement>(".project-item").forEach((item) => {
      gsap.from(item, {
        opacity: 0,
        y: 50,
        duration: 0.8,
        ease: "power4.out",
        scrollTrigger: {
          trigger: item,
          start: "top 80%",
          toggleActions: "play none none none"
        }
      });
    });
  }, { scope: container });

  const onProjectEnter = (e: React.MouseEvent<HTMLDivElement>) => {
    const img = e.currentTarget.querySelector("img");
    if (img) {
      gsap.to(img, {
        scale: 1.05,
        duration: 0.8,
        ease: "power4.out"
      });
    }
  };

  const onProjectLeave = (e: React.MouseEvent<HTMLDivElement>) => {
    const img = e.currentTarget.querySelector("img");
    if (img) {
      gsap.to(img, {
        scale: 1,
        duration: 0.8,
        ease: "power4.out"
      });
    }
  };

  return (
    <section ref={container} className="py-24 md:py-48 px-6 md:px-12 max-w-7xl mx-auto">
      <div className="flex justify-between items-end mb-16 md:mb-24">
        <h2 className="font-mono text-xs uppercase tracking-widest opacity-50">02 // Selected Work</h2>
        <HoverLink to="/work" text="View All" className="font-mono text-xs uppercase tracking-widest" />
      </div>

      <div className="flex flex-col gap-24 md:gap-48">
        {projects.map((project, index) => (
          <div
            key={project.id}
            onMouseEnter={onProjectEnter}
            onMouseLeave={onProjectLeave}
            className={`project-item flex flex-col ${index % 2 !== 0 ? 'md:flex-row-reverse' : 'md:flex-row'} gap-8 md:gap-16 items-center`}
          >
            <div className="w-full md:w-2/3 overflow-hidden group">
              <div className="aspect-4/3 w-full overflow-hidden">
                <img src={project.image} alt={project.title} className="w-full h-full object-cover transition-transform" referrerPolicy="no-referrer" />
              </div>
            </div>
            <div className="w-full md:w-1/3 flex flex-col gap-4">
              <div className="font-mono text-[10px] uppercase tracking-widest opacity-50 flex justify-between">
                <span>{project.category}</span>
                <span>{project.year}</span>
              </div>
              <h3 className="font-display text-4xl md:text-6xl font-bold tracking-tighter uppercase">{project.title}</h3>
              <div className="mt-4 flex items-center gap-4 font-mono text-xs uppercase tracking-widest">
                <HoverLink to={`/work/${project.id}`} text="View Case" />
                <span className="w-8 h-px bg-[#050505]"></span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
