import { useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const steps = [
  {
    num: "01",
    title: "Discovery",
    desc: "Understanding the brand, audience, and technical requirements to form a solid foundation.",
  },
  {
    num: "02",
    title: "Design",
    desc: "Crafting the visual language, typography, and motion guidelines for the experience.",
  },
  {
    num: "03",
    title: "Development",
    desc: "Translating design into performant, accessible, and interactive code.",
  },
  {
    num: "04",
    title: "Launch",
    desc: "Rigorous testing, optimization, and deployment to ensure a flawless release.",
  }
];

export default function ProcessSection() {
  const container = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    // Reveal animation for each step
    steps.forEach((_, i) => {
      const stepEl = `.v-step-${i}`;
      const contentEl = `.v-step-content-${i}`;
      const numEl = `.v-step-num-${i}`;

      gsap.from(contentEl, {
        opacity: 0,
        y: 60,
        duration: 1,
        ease: "power4.out",
        scrollTrigger: {
          trigger: stepEl,
          start: "top 70%",
          toggleActions: "play none none reverse"
        }
      });

      gsap.from(numEl, {
        scale: 0.8,
        opacity: 0,
        duration: 1.5,
        ease: "power4.out",
        scrollTrigger: {
          trigger: stepEl,
          start: "top 80%",
          toggleActions: "play none none reverse"
        }
      });
    });

    // Vertical progress line
    gsap.to(".process-v-progress", {
      scaleY: 1,
      ease: "none",
      scrollTrigger: {
        trigger: container.current,
        start: "top center",
        end: "bottom center",
        scrub: true
      }
    });

  }, { scope: container });

  return (
    <section ref={container} className="py-24 md:py-48 px-6 md:px-12 bg-[#050505] text-[#E4E3E0] relative overflow-hidden">
      <div className="max-w-7xl mx-auto">

        {/* Section Header */}
        <div className="mb-24 md:mb-48 flex flex-col md:flex-row justify-between items-start gap-8">
          <h2 className="font-mono text-xs uppercase tracking-widest opacity-50">03 // Process</h2>
          <div className="max-w-xl">
            <p className="font-display text-4xl md:text-6xl font-bold tracking-tighter uppercase leading-[0.9]">
              A disciplined approach to <span className="italic opacity-50">exceptional</span> digital results.
            </p>
          </div>
        </div>

        {/* Steps Column */}
        <div className="relative">
          {/* Vertical Progress Indicator */}
          <div className="absolute left-0 md:left-1/2 top-0 bottom-0 w-px bg-white/10 -translate-x-1/2 hidden md:block" />
          <div className="process-v-progress absolute left-0 md:left-1/2 top-0 bottom-0 w-px bg-[#E4E3E0] -translate-x-1/2 origin-top scale-y-0 hidden md:block" />

          <div className="flex flex-col gap-32 md:gap-64">
            {steps.map((step, i) => (
              <div
                key={step.num}
                className={`v-step-${i} relative flex flex-col md:flex-row items-center gap-12 md:gap-24`}
              >
                {/* Visual Side (Numbers) */}
                <div className={`flex-1 flex justify-center md:justify-end order-1 ${i % 2 === 0 ? 'md:order-1' : 'md:order-2 md:justify-start'}`}>
                  <div className={`v-step-num-${i} relative`}>
                    <span
                      className="font-display text-[30vw] md:text-[20vw] font-bold leading-none select-none opacity-10"
                      style={{ WebkitTextStroke: '2px #E4E3E0', color: 'transparent' }}
                    >
                      {step.num}
                    </span>
                  </div>
                </div>

                {/* Content Side */}
                <div className={`flex-1 order-2 ${i % 2 === 0 ? 'md:order-2 md:pl-12' : 'md:order-1 md:pr-12 md:text-right'}`}>
                  <div className={`v-step-content-${i} max-w-lg mx-auto md:mx-0 ${i % 2 !== 0 ? 'md:ml-auto' : ''}`}>
                    <div className="font-mono text-[10px] uppercase tracking-widest opacity-40 mb-4 block">
                      Phase.0{i + 1}
                    </div>
                    <h3 className="font-display text-4xl md:text-6xl font-bold tracking-tighter uppercase mb-6">
                      {step.title}
                    </h3>
                    <p className="font-sans text-lg md:text-xl opacity-60 leading-relaxed">
                      {step.desc}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Noise overlay */}
      <div className="absolute inset-0 opacity-[0.03] pointer-events-none z-10" style={{ backgroundImage: 'url("data:image/svg+xml,%3Csvg viewBox=%220 0 200 200%22 xmlns=%22http://www.w3.org/2000/svg%22%3E%3Cfilter id=%22noiseFilter%22%3E%3CfeTurbulence type=%22fractalNoise%22 baseFrequency=%220.65%22 numOctaves=%223%22 stitchTiles=%22stitch%22/%3E%3C/filter%3E%3Crect width=%22100%25%22 height=%22100%25%22 filter=%22url(%23noiseFilter)%22/%3E%3C/svg%3E")' }}></div>
    </section>
  );
}
