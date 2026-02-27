import { useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const services = [
  "Creative Direction",
  "Frontend Development",
  "WebGL & 3D",
  "Interaction Design",
  "Performance Optimization"
];

export default function ServicesSection() {
  const container = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    gsap.from(".service-item", {
      opacity: 0,
      x: -20,
      duration: 0.8,
      ease: "power4.inOut",
      stagger: 0.1,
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
          <h2 className="font-mono text-xs uppercase tracking-widest opacity-50">04 // Services</h2>
        </div>
        <div className="md:col-span-8 flex flex-col">
          {services.map((service) => (
            <div
              key={service}
              className="service-item border-b border-[#050505]/10 py-8 first:pt-0 group cursor-pointer"
            >
              <h3 className="font-display text-3xl md:text-5xl font-medium tracking-tight group-hover:italic transition-all duration-300">
                {service}
              </h3>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
