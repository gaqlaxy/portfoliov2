import React, { useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";

export default function PageTransition({ children, className = "" }: { children: React.ReactNode, className?: string }) {
  const container = useRef<HTMLDivElement>(null);
  const slideOutOverlay = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    // Entrance Animation
    gsap.from(container.current, {
      opacity: "0",
      y: "20",
      duration: "0.8",
      ease: "power4.out"
    });

    // Slide out overlay (Triggers on Enter)
    if (slideOutOverlay.current) {
      gsap.to(slideOutOverlay.current, {
        clipPath: "polygon(0 100%, 100% 100%, 100% 100%, 0 100%)",
        duration: "0.8",
        ease: "power4.inOut"
      });
    }
  }, { scope: container });

  return (
    <div ref={container} className="relative">
      <div className={className}>
        {children}
      </div>

      {/* Slide Out Overlay (Triggers on Enter) */}
      <div
        ref={slideOutOverlay}
        className="fixed inset-0 bg-[#050505] z-100 pointer-events-none"
        style={{ clipPath: "polygon(0 0, 100% 0, 100% 100%, 0 100%)" }}
      >
        <div className="absolute inset-0 opacity-[0.03] pointer-events-none" style={{ backgroundImage: 'url("data:image/svg+xml,%3Csvg viewBox=%220 0 200 200%22 xmlns=%22http://www.w3.org/2000/svg%22%3E%3Cfilter id=%22noiseFilter%22%3E%3CfeTurbulence type=%22fractalNoise%22 baseFrequency=%220.65%22 numOctaves=%223%22 stitchTiles=%22stitch%22/%3E%3C/filter%3E%3Crect width=%22100%25%22 height=%22100%25%22 filter=%22url(%23noiseFilter)%22/%3E%3C/svg%3E")' }}></div>
      </div>
    </div>
  );
}
