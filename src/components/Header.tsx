import { useState, useEffect, useRef } from "react";
import { Link, useLocation } from "react-router-dom";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import HoverLink from "./HoverLink";

export default function Header() {
  const [isOpen, setIsOpen] = useState(false);
  const location = useLocation();
  const headerRef = useRef<HTMLElement>(null);
  const overlayRef = useRef<HTMLDivElement>(null);
  const menuLinksRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setIsOpen(false);
  }, [location]);

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
    }
  }, [isOpen]);

  useGSAP(() => {
    // Initial entrance for desktop items
    gsap.from(".header-item", {
      y: "100%",
      duration: 1,
      ease: "power4.inOut",
      stagger: 0.1
    });
  }, { scope: headerRef });

  useGSAP(() => {
    if (isOpen) {
      // Menu Open Animation
      const tl = gsap.timeline({ defaults: { ease: "power4.inOut" } });
      tl.to(overlayRef.current, {
        clipPath: "polygon(0 0, 100% 0, 100% 100%, 0 100%)",
        duration: 1
      })
        .from(".menu-link", {
          y: "100%",
          duration: 0.8,
          stagger: 0.1
        }, "-=0.6");
    } else {
      // Menu Close Animation (if not the first render)
      if (overlayRef.current) {
        gsap.to(overlayRef.current, {
          clipPath: "polygon(0 100%, 100% 100%, 100% 100%, 0 100%)",
          duration: 1,
          ease: "power4.inOut"
        });
      }
    }
  }, [isOpen]);

  const navItems = [
    { name: "Home", path: "/" },
    { name: "Work", path: "/work" },
    { name: "Studio", path: "/studio" },
    { name: "Contact", path: "/contact" },
  ];

  return (
    <>
      <header ref={headerRef} className="fixed top-0 left-0 w-full p-6 md:p-12 flex justify-between items-start z-40 mix-blend-difference text-[#E4E3E0]">
        <Link to="/" className="font-display font-bold text-xl tracking-tighter overflow-hidden">
          <div className="header-item">
            PRAKASH
          </div>
        </Link>

        <nav className="hidden md:flex gap-8 font-mono text-xs uppercase tracking-widest">
          {navItems.slice(1).map((item) => (
            <div key={item.name} className="overflow-hidden">
              <div className="header-item">
                <HoverLink to={item.path} text={item.name} className="block" />
              </div>
            </div>
          ))}
        </nav>

        <HoverLink
          text={isOpen ? "Close" : "Menu"}
          className="md:hidden font-mono text-xs uppercase tracking-widest z-50 relative"
          onClick={() => setIsOpen(!isOpen)}
        />
      </header>

      {/* Mobile Nav Overlay */}
      <div
        ref={overlayRef}
        className="fixed inset-0 bg-[#050505] text-[#E4E3E0] z-30 flex flex-col justify-center p-6"
        style={{ clipPath: "polygon(0 0, 100% 0, 100% 0, 0 0)" }}
      >
        {/* Noise overlay for menu */}
        <div className="absolute inset-0 opacity-[0.03] pointer-events-none" style={{ backgroundImage: 'url("data:image/svg+xml,%3Csvg viewBox=%220 0 200 200%22 xmlns=%22http://www.w3.org/2000/svg%22%3E%3Cfilter id=%22noiseFilter%22%3E%3CfeTurbulence type=%22fractalNoise%22 baseFrequency=%220.65%22 numOctaves=%223%22 stitchTiles=%22stitch%22/%3E%3C/filter%3E%3Crect width=%22100%25%22 height=%22100%25%22 filter=%22url(%23noiseFilter)%22/%3E%3C/svg%3E")' }}></div>

        <nav ref={menuLinksRef} className="flex flex-col gap-4 relative z-10">
          {navItems.map((item) => (
            <div key={item.name} className="overflow-hidden">
              <div className="menu-link">
                <HoverLink to={item.path} text={item.name} className="font-display text-6xl font-bold tracking-tighter uppercase block" onClick={() => setIsOpen(false)} />
              </div>
            </div>
          ))}
        </nav>

        <div className="absolute bottom-12 left-6 right-6 flex justify-between font-mono text-[10px] uppercase tracking-widest opacity-50 z-10">
          <span>Socials</span>
          <div className="flex gap-4">
            <HoverLink href="#" text="TW" />
            <HoverLink href="#" text="IG" />
            <HoverLink href="#" text="IN" />
          </div>
        </div>
      </div>
    </>
  );
}
