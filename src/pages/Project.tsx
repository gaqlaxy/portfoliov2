import React, { useRef } from "react";
import { useParams, Navigate } from "react-router-dom";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import PageTransition from "../components/PageTransition";
import HoverLink from "../components/HoverLink";

gsap.registerPlugin(ScrollTrigger);

const projectsData = {
  "1": {
    title: "Aura",
    category: "E-Commerce",
    year: "2025",
    client: "Aura Beauty",
    role: "Frontend & WebGL",
    description: "Aura is a premium e-commerce platform redefining the digital beauty experience. We integrated custom WebGL shaders to create fluid, interactive product showcases that respond to user scroll and cursor movements, elevating the standard shopping journey into an immersive brand experience.",
    heroImage: "https://picsum.photos/seed/aura/1920/1080?grayscale",
    gallery: [
      "https://picsum.photos/seed/aura1/800/1000?grayscale",
      "https://picsum.photos/seed/aura2/1200/800?grayscale",
      "https://picsum.photos/seed/aura3/800/1000?grayscale"
    ],
    nextProject: { id: "2", title: "Nexus" }
  },
  "2": {
    title: "Nexus",
    category: "Web3 Platform",
    year: "2024",
    client: "Nexus Labs",
    role: "Lead Developer",
    description: "Nexus is a decentralized platform built for the next generation of creators. The challenge was to make complex blockchain interactions feel seamless and intuitive. We achieved this through a brutalist, typography-driven interface paired with buttery-smooth micro-interactions.",
    heroImage: "https://picsum.photos/seed/nexus/1920/1080?grayscale",
    gallery: [
      "https://picsum.photos/seed/nexus1/800/1000?grayscale",
      "https://picsum.photos/seed/nexus2/1200/800?grayscale",
      "https://picsum.photos/seed/nexus3/800/1000?grayscale"
    ],
    nextProject: { id: "3", title: "Lumina" }
  },
  "3": {
    title: "Lumina",
    category: "Portfolio",
    year: "2024",
    client: "Lumina Studio",
    role: "Design & Dev",
    description: "A digital portfolio for an award-winning architecture firm. The design mirrors their physical work: structural, precise, and monumental. We utilized massive typography, asymmetrical grids, and high-performance scroll animations to bring their buildings to life on the web.",
    heroImage: "https://picsum.photos/seed/lumina/1920/1080?grayscale",
    gallery: [
      "https://picsum.photos/seed/lumina1/800/1000?grayscale",
      "https://picsum.photos/seed/lumina2/1200/800?grayscale",
      "https://picsum.photos/seed/lumina3/800/1000?grayscale"
    ],
    nextProject: { id: "1", title: "Aura" }
  }
};

export default function Project() {
  const { id } = useParams<{ id: string }>();
  const project = id ? projectsData[id as keyof typeof projectsData] : null;
  const container = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    if (!project) return;

    // Hero Image Reveal
    gsap.from(".hero-image-reveal", {
      clipPath: "polygon(0 100%, 100% 100%, 100% 100%, 0 100%)",
      duration: 1.5,
      ease: "power4.inOut",
      delay: 0.2
    });

    // Paragraph reveal
    gsap.from(".project-desc", {
      opacity: 0,
      y: 20,
      duration: 0.8,
      ease: "power4.out",
      scrollTrigger: {
        trigger: ".project-desc",
        start: "top 80%",
        toggleActions: "play none none none"
      }
    });

    // Gallery reveals
    gsap.utils.toArray<HTMLElement>(".gallery-item").forEach((item) => {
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

  }, { scope: container, dependencies: [id] });

  if (!project) {
    return <Navigate to="/work" replace />;
  }

  return (
    <PageTransition className="pt-32 pb-24">
      <div ref={container}>
        {/* Project Header */}
        <div className="px-6 md:px-12 max-w-7xl mx-auto mb-12 md:mb-24">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-8 mb-12">
            <h1 className="font-display text-[15vw] md:text-[10vw] leading-[0.8] font-bold tracking-tighter uppercase">
              {project.title}
            </h1>
            <div className="font-mono text-[10px] uppercase tracking-widest opacity-50 text-right hidden md:block pb-4">
              Scroll to explore ↓
            </div>
          </div>

          {/* Meta Grid */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 border-t border-[#050505] pt-6 font-mono text-[10px] uppercase tracking-widest">
            <div className="flex flex-col gap-2">
              <span className="opacity-50">Client</span>
              <span className="font-medium">{project.client}</span>
            </div>
            <div className="flex flex-col gap-2">
              <span className="opacity-50">Role</span>
              <span className="font-medium">{project.role}</span>
            </div>
            <div className="flex flex-col gap-2">
              <span className="opacity-50">Category</span>
              <span className="font-medium">{project.category}</span>
            </div>
            <div className="flex flex-col gap-2 md:items-end">
              <span className="opacity-50">Year</span>
              <span className="font-medium">{project.year}</span>
            </div>
          </div>
        </div>

        {/* Hero Image */}
        <div className="w-full px-6 md:px-12 mb-24 md:mb-48">
          <div className="hero-image-reveal w-full aspect-video md:aspect-21/9 overflow-hidden" style={{ clipPath: "polygon(0 0, 100% 0, 100% 100%, 0 100%)" }}>
            <img
              src={project.heroImage}
              alt={project.title}
              className="w-full h-full object-cover"
              referrerPolicy="no-referrer"
            />
          </div>
        </div>

        {/* Description */}
        <div className="px-6 md:px-12 max-w-7xl mx-auto mb-24 md:mb-48">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-12">
            <div className="md:col-span-4">
              <h2 className="font-mono text-xs uppercase tracking-widest opacity-50">The Challenge</h2>
            </div>
            <div className="md:col-span-8">
              <p className="project-desc font-display text-2xl md:text-4xl leading-tight tracking-tight font-medium">
                {project.description}
              </p>
            </div>
          </div>
        </div>

        {/* Gallery */}
        <div className="px-6 md:px-12 max-w-7xl mx-auto mb-24 md:mb-48 flex flex-col gap-12 md:gap-24">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 md:gap-24">
            <div className="gallery-item aspect-4/5 w-full overflow-hidden">
              <img src={project.gallery[0]} alt={`${project.title} detail 1`} className="w-full h-full object-cover" referrerPolicy="no-referrer" />
            </div>
            <div className="gallery-item aspect-4/5 w-full overflow-hidden md:mt-32">
              <img src={project.gallery[2]} alt={`${project.title} detail 2`} className="w-full h-full object-cover" referrerPolicy="no-referrer" />
            </div>
          </div>
          <div className="gallery-item aspect-video w-full overflow-hidden">
            <img src={project.gallery[1]} alt={`${project.title} detail 3`} className="w-full h-full object-cover" referrerPolicy="no-referrer" />
          </div>
        </div>

        {/* Next Project */}
        <div className="px-6 md:px-12 max-w-7xl mx-auto border-t border-[#050505] pt-12 md:pt-24 flex flex-col items-center text-center">
          <span className="font-mono text-[10px] uppercase tracking-widest opacity-50 mb-8">Next Project</span>
          <HoverLink
            to={`/work/${project.nextProject.id}`}
            text={project.nextProject.title}
            className="font-display text-[12vw] md:text-[8vw] leading-none font-bold tracking-tighter uppercase"
          />
        </div>
      </div>
    </PageTransition>
  );
}
