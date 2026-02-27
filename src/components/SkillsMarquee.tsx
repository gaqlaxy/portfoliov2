import { useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";

export default function SkillsMarquee() {
  const container = useRef<HTMLDivElement>(null);
  const marqueeRef = useRef<HTMLDivElement>(null);

  const skills = [
    "React", "TypeScript", "Framer Motion", "Tailwind CSS", "Next.js", "Creative Coding", "GSAP"
  ];

  const repeatedSkills = [...skills, ...skills, ...skills].join("  —  ");

  useGSAP(() => {
    gsap.to(marqueeRef.current, {
      x: "-33.33%",
      duration: 20,
      repeat: -1,
      ease: "none"
    });
  }, { scope: container });

  return (
    <div className="overflow-hidden w-full border-y border-white/5">
      <section ref={container} className="py-20 md:py-32 bg-[#050505] text-[#E4E3E0]">
        <div className="flex whitespace-nowrap">
          <div
            ref={marqueeRef}
            className="font-display text-[8vw] font-bold tracking-tighter uppercase"
          >
            {repeatedSkills}  —
          </div>
        </div>
      </section>
    </div>
  );
}
