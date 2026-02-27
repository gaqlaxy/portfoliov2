import { useRef } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';

export default function Hero() {
  const container = useRef<HTMLDivElement>(null);
  const badgeRef = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    const tl = gsap.timeline({ defaults: { ease: "power4.out" } });

    // Entrance animations
    tl.from(".staircase-text", {
      y: '100%',
      duration: 1.2,
      stagger: 0.1,
      delay: 0.1
    })
      .from(".badge-container", {
        scale: 0,
        opacity: 0,
        duration: 1,
      }, "-=0.6")
      .from(".line-divider", {
        width: 0,
        duration: 1.2,
      }, "-=0.7")
      .from(".hero-footer", {
        opacity: 0,
        y: 20,
        duration: 1,
      }, "-=0.4");

    // Infinite rotation for badge
    gsap.to(".badge-rotate", {
      rotate: 360,
      duration: 10,
      repeat: -1,
      ease: "none"
    });

  }, { scope: container });

  return (
    <div ref={container} className="h-screen w-full flex flex-col justify-between px-6 md:px-12 pt-32 pb-8 relative">

      {/* Main Typography - Staircase Layout */}
      <div className="flex-1 flex flex-col justify-center w-full relative z-10">

        {/* Line 1 */}
        <div className="overflow-hidden">
          <h1 className="staircase-text font-display text-[18vw] md:text-[13vw] leading-[0.8] font-bold tracking-tighter uppercase">
            Interactive
          </h1>
        </div>

        {/* Line 2 */}
        <div className="flex items-center justify-end w-full gap-6 md:gap-12">
          <div className="badge-container hidden md:flex w-24 h-24 md:w-32 md:h-32 rounded-full border border-[#050505] items-center justify-center relative">
            <div className="badge-rotate absolute inset-2 border border-dashed border-[#050505]/40 rounded-full" />
            <span className="font-mono text-[10px] uppercase tracking-widest text-center leading-tight">
              Available<br />Now
            </span>
          </div>

          <div className="overflow-hidden">
            <h1 className="staircase-text font-display text-[18vw] md:text-[13vw] leading-[0.8] font-bold tracking-tighter uppercase">
              Frontend
            </h1>
          </div>
        </div>

        {/* Line 3 */}
        <div className="overflow-hidden flex items-center gap-4 md:gap-8 md:ml-[10vw]">
          <div className="line-divider h-[1vw] max-h-[12px] bg-[#050505] hidden md:block" />
          <h1 className="staircase-text font-display text-[18vw] md:text-[13vw] leading-[0.8] font-bold tracking-tighter uppercase italic">
            Developer
          </h1>
        </div>
      </div>

      {/* Brutalist Footer Grid */}
      <div className="hero-footer grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-4 border-t border-[#050505] pt-6 font-mono text-[10px] uppercase tracking-widest">
        <div className="flex flex-col gap-2">
          <span className="opacity-50">Location</span>
          <span className="font-medium">Chennai, India</span>
        </div>
        <div className="flex flex-col gap-2">
          <span className="opacity-50">Focus</span>
          <span className="font-medium">UI & Motion</span>
        </div>
        <div className="flex flex-col gap-2">
          <span className="opacity-50">Availability</span>
          <span className="font-medium">Available for Freelance and Fulltime</span>
        </div>
        <div className="flex flex-col gap-2 md:items-end">
          <span className="opacity-50">Discover</span>
          <span className="font-medium animate-bounce mt-1">Scroll ↓</span>
        </div>
      </div>

    </div>
  );
}
