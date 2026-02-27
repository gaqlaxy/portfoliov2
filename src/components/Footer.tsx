import HoverLink from "./HoverLink";

export default function Footer() {
  return (
    <footer className="bg-[#050505] text-[#E4E3E0] py-24 px-6 md:px-12 relative overflow-hidden flex flex-col items-center justify-center min-h-[80vh]">
      <div className="absolute inset-0 opacity-[0.03] pointer-events-none" style={{ backgroundImage: 'url("data:image/svg+xml,%3Csvg viewBox=%220 0 200 200%22 xmlns=%22http://www.w3.org/2000/svg%22%3E%3Cfilter id=%22noiseFilter%22%3E%3CfeTurbulence type=%22fractalNoise%22 baseFrequency=%220.65%22 numOctaves=%223%22 stitchTiles=%22stitch%22/%3E%3C/filter%3E%3Crect width=%22100%25%22 height=%22100%25%22 filter=%22url(%23noiseFilter)%22/%3E%3C/svg%3E")' }}></div>
      
      <div className="max-w-4xl w-full flex flex-col items-center text-center z-10">
        <p className="font-mono text-xs uppercase tracking-widest opacity-50 mb-8">Got a project in mind?</p>
        
        <HoverLink 
          to="/contact" 
          text="Let's Talk" 
          className="font-display text-[12vw] md:text-[8vw] leading-none font-bold tracking-tighter uppercase" 
        />
        
        <div className="mt-24 w-full flex flex-col md:flex-row justify-between items-center gap-8 font-mono text-[10px] uppercase tracking-widest opacity-50">
          <div>© {new Date().getFullYear()} Studio. All rights reserved.</div>
          <div className="flex gap-6">
            <HoverLink href="#" text="Twitter" />
            <HoverLink href="#" text="Instagram" />
            <HoverLink href="#" text="LinkedIn" />
          </div>
          <div>Local Time: {new Date().toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit', timeZoneName: 'short' })}</div>
        </div>
      </div>
    </footer>
  );
}
