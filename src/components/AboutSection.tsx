import { useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import HoverLink from "./HoverLink";

gsap.registerPlugin(ScrollTrigger);

export default function AboutSection() {
  const container = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    gsap.from(".about-reveal", {
      opacity: 0,
      y: 20,
      duration: 0.8,
      ease: "power4.inOut",
      stagger: 0.2,
      scrollTrigger: {
        trigger: container.current,
        start: "top 80%",
        toggleActions: "play none none none"
      }
    });
  }, { scope: container });

  return (
    <section ref={container} className="py-24 md:py-48 px-6 md:px-12 max-w-7xl mx-auto">
      <div className="grid grid-cols-1 md:grid-cols-12 gap-12">
        <div className="md:col-span-4">
          <h2 className="font-mono text-xs uppercase tracking-widest opacity-50">01 // About</h2>
        </div>
        <div className="md:col-span-8">
          <p className="about-reveal font-display text-3xl md:text-5xl leading-tight tracking-tight font-medium">
            I bridge the gap between design and engineering, creating interactive experiences that are both technically robust and visually compelling. My approach focuses on fluid motion, meticulous typography, and performant code.
          </p>

          <div className="about-reveal mt-12 flex items-center gap-4 font-mono text-xs uppercase tracking-widest">
            <HoverLink to="/studio" text="More about me" />
            <span className="w-8 h-px bg-[#050505]"></span>
          </div>
        </div>
      </div>
    </section>
  );
}
