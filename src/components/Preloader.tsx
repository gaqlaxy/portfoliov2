import React, { useEffect, useState, useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";

const Preloader: React.FC<{ onComplete: () => void }> = ({ onComplete }) => {
  const [percent, setPercent] = useState(0);
  const [phase, setPhase] = useState<'loading' | 'expanding'>('loading');
  const container = useRef<HTMLDivElement>(null);
  const pillRef = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    // Initial number count up
    const counter = { value: 0 };
    gsap.to(counter, {
      value: 100,
      duration: 3,
      ease: "power2.inOut",
      onUpdate: () => setPercent(Math.round(counter.value)),
      onComplete: () => {
        setPhase('expanding');
        // Phase transition: pill expands to cover screen
        gsap.to(pillRef.current, {
          scale: 150,
          duration: 1.2,
          ease: "power4.inOut",
          onComplete: () => onComplete()
        });
      }
    });

    // Marquee animations
    gsap.utils.toArray<HTMLElement>(".preloader-marquee").forEach((el, i) => {
      const direction = el.dataset.direction === 'left' ? -1 : 1;
      gsap.to(el, {
        x: `${direction * 50}%`,
        duration: 20,
        repeat: -1,
        ease: "none"
      });
    });

  }, { scope: container });

  return (
    <div
      ref={container}
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#050505] overflow-hidden"
    >
      {/* Noise overlay */}
      <div className="absolute inset-0 opacity-[0.03] pointer-events-none" style={{ backgroundImage: 'url("data:image/svg+xml,%3Csvg viewBox=%220 0 200 200%22 xmlns=%22http://www.w3.org/2000/svg%22%3E%3Cfilter id=%22noiseFilter%22%3E%3CfeTurbulence type=%22fractalNoise%22 baseFrequency=%220.65%22 numOctaves=%223%22 stitchTiles=%22stitch%22/%3E%3C/filter%3E%3Crect width=%22100%25%22 height=%22100%25%22 filter=%22url(%23noiseFilter)%22/%3E%3C/svg%3E")' }}></div>

      {/* Marquees */}
      <div className="absolute inset-0 flex flex-col justify-center gap-4 opacity-20 rotate-[-5deg] scale-125 pointer-events-none">
        <Marquee text="CREATIVE DEVELOPER " direction="left" />
        <Marquee text="INTERACTIVE DESIGN " direction="right" />
        <Marquee text="PRAKASH PORTFOLIO " direction="left" />
        <Marquee text="DIGITAL EXPERIENCE " direction="right" />
      </div>

      {/* Corner Details */}
      <div
        className={`absolute inset-6 pointer-events-none flex flex-col justify-between z-10 transition-opacity duration-500 ${phase === 'expanding' ? 'opacity-0 scale-105 pointer-events-none' : 'opacity-100 scale-100'}`}
      >
        <div className="flex justify-between font-mono text-[10px] text-[#E4E3E0]/50 tracking-widest uppercase">
          <span>SYS.01 // CORE</span>
          <span>[ INITIALIZING ]</span>
        </div>
        <div className="flex justify-between font-mono text-[10px] text-[#E4E3E0]/50 tracking-widest uppercase">
          <span>LAT: 13.0827 N / LON: 80.2707 E</span>
          <span>AWAITING...</span>
        </div>
      </div>

      {/* Center Pill */}
      <div
        ref={pillRef}
        className="relative z-20 flex items-center justify-center bg-[#E4E3E0] rounded-full overflow-hidden"
        style={{ width: 140, height: 56 }}
      >
        <div
          className={`font-mono text-xl font-bold text-[#050505] transition-all duration-300 ${phase === 'expanding' ? 'opacity-0 scale-50' : 'opacity-100 scale-100'}`}
        >
          <span>{percent}</span>%
        </div>
      </div>

      {/* Loading Text */}
      <div
        className={`absolute bottom-16 left-1/2 -translate-x-1/2 font-mono text-[10px] tracking-[0.4em] text-[#E4E3E0] uppercase text-center w-full transition-all duration-500 ${phase === 'expanding' ? 'opacity-0 translate-y-5' : 'opacity-100 translate-y-0'}`}
      >
        Initializing Experience
      </div>
    </div>
  );
};

const Marquee = ({ text, direction }: { text: string; direction: 'left' | 'right' }) => {
  const repeatedText = Array(10).fill(text).join(" ");
  return (
    <div className="flex whitespace-nowrap overflow-hidden">
      <div
        className="preloader-marquee font-display text-[10vw] font-bold tracking-tighter text-transparent"
        style={{ WebkitTextStroke: '1px rgba(228, 227, 224, 0.25)' }}
        data-direction={direction}
      >
        {repeatedText}
      </div>
    </div>
  );
};

export default Preloader;
