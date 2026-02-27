import PageTransition from "../components/PageTransition";
import HoverLink from "../components/HoverLink";

export default function Contact() {
  return (
    <PageTransition className="pt-32 min-h-[70vh] flex flex-col justify-center px-6 md:px-12 max-w-7xl mx-auto">
      <h1 className="font-display text-[12vw] md:text-[8vw] leading-none font-bold tracking-tighter uppercase mb-12">
        Say Hello
      </h1>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-24">
        <div>
          <p className="font-sans text-xl md:text-2xl leading-relaxed max-w-md">
            I'm currently available for freelance projects and full-time opportunities. Let's build something great together.
          </p>
          
          <div className="mt-12 flex flex-col items-start gap-4 font-mono text-sm uppercase tracking-widest">
            <HoverLink href="mailto:hello@example.com" text="hello@example.com" />
            <HoverLink href="tel:+1234567890" text="+1 234 567 890" />
          </div>
        </div>
        
        <form className="flex flex-col gap-8">
          <div className="flex flex-col gap-2">
            <label className="font-mono text-xs uppercase tracking-widest opacity-50">Name</label>
            <input type="text" className="bg-transparent border-b border-[#050505]/20 py-2 focus:outline-none focus:border-[#050505] transition-colors rounded-none" />
          </div>
          <div className="flex flex-col gap-2">
            <label className="font-mono text-xs uppercase tracking-widest opacity-50">Email</label>
            <input type="email" className="bg-transparent border-b border-[#050505]/20 py-2 focus:outline-none focus:border-[#050505] transition-colors rounded-none" />
          </div>
          <div className="flex flex-col gap-2">
            <label className="font-mono text-xs uppercase tracking-widest opacity-50">Message</label>
            <textarea rows={4} className="bg-transparent border-b border-[#050505]/20 py-2 focus:outline-none focus:border-[#050505] transition-colors resize-none rounded-none"></textarea>
          </div>
          <button type="button" className="self-start mt-4 px-8 py-4 bg-[#050505] text-[#E4E3E0] font-mono text-xs uppercase tracking-widest hover:bg-[#050505]/80 transition-colors">
            Send Message
          </button>
        </form>
      </div>
    </PageTransition>
  );
}
