import { Github, Twitter, Linkedin, ArrowRight, ExternalLink } from 'lucide-react';

export function Footer() {
  return (
    <footer className="pt-24 pb-12 border-t border-white/5">
      <div className="max-w-7xl mx-auto px-6">
        {/* Final CTA Bar */}
        <div className="w-full bg-primary rounded-[3rem] p-12 mb-24 flex flex-col md:flex-row justify-between items-center gap-8 relative overflow-hidden group">
           <div className="absolute inset-0 bg-accent/20 translate-y-full group-hover:translate-y-0 transition-transform duration-500 pointer-events-none" />
           <div className="relative z-10 text-center md:text-left">
              <h2 className="text-4xl md:text-5xl font-bold mb-4 tracking-tighter">Ready to build the future?</h2>
              <p className="text-white/80 max-w-md">Let's turn your vision into a high-performance reality.</p>
           </div>
           <button className="relative z-10 bg-white text-onyx px-10 py-5 rounded-full font-bold text-lg hover:scale-105 transition-transform flex items-center gap-3">
              Start Your Project <ArrowRight />
           </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-20">
          <div>
            <div className="flex items-center gap-2 mb-8">
              <div className="w-10 h-10 bg-primary rounded-sm flex items-center justify-center font-heading font-bold text-xl">V</div>
              <span className="font-heading font-bold text-2xl tracking-tight">VAULT</span>
            </div>
            <p className="text-white/40 mb-8 max-w-xs">
              Architecting immersive digital experiences for the world's most ambitious brands.
            </p>
            <div className="flex items-center gap-3">
               <div className="w-2 h-2 rounded-full bg-accent animate-pulse" />
               <span className="text-xs font-bold uppercase tracking-widest text-accent">Status: Available for Work</span>
            </div>
          </div>

          <div>
             <h4 className="font-bold text-lg mb-6">Navigation</h4>
             <ul className="space-y-4 text-white/50">
               <li><a href="#" className="hover:text-accent transition-colors">Hero</a></li>
               <li><a href="#templates" className="hover:text-accent transition-colors">Template Shop</a></li>
               <li><a href="#work" className="hover:text-accent transition-colors">Case Studies</a></li>
               <li><a href="#pricing" className="hover:text-accent transition-colors">Service Pricing</a></li>
             </ul>
          </div>

          <div>
             <h4 className="font-bold text-lg mb-6">Template Categories</h4>
             <ul className="space-y-4 text-white/50">
               <li><a href="#" className="hover:text-accent transition-colors">SaaS & Dashboards</a></li>
               <li><a href="#" className="hover:text-accent transition-colors">Creative Portfolios</a></li>
               <li><a href="#" className="hover:text-accent transition-colors">Web3 & Crypto</a></li>
               <li><a href="#" className="hover:text-accent transition-colors">E-Commerce</a></li>
             </ul>
          </div>

          <div>
             <h4 className="font-bold text-lg mb-6">Connect</h4>
             <div className="flex gap-4 mb-8">
                <a href="#" className="w-12 h-12 rounded-xl bg-white/5 flex items-center justify-center border border-white/10 hover:bg-white/10 transition-colors">
                   <Github size={20} />
                </a>
                <a href="#" className="w-12 h-12 rounded-xl bg-white/5 flex items-center justify-center border border-white/10 hover:bg-white/10 transition-colors">
                   <Twitter size={20} />
                </a>
                <a href="#" className="w-12 h-12 rounded-xl bg-white/5 flex items-center justify-center border border-white/10 hover:bg-white/10 transition-colors">
                   <Linkedin size={20} />
                </a>
             </div>
             <a href="#" className="text-sm font-bold text-white flex items-center gap-2 group">
                Download Resume <ExternalLink size={14} className="group-hover:translate-x-0.5 transition-transform" />
             </a>
          </div>
        </div>

        <div className="flex flex-col md:flex-row justify-between items-center gap-6 text-white/30 text-xs">
           <p>© 2026 Vault Portfolio. All Rights Reserved.</p>
           <div className="flex gap-8">
              <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
              <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
              <a href="#" className="hover:text-white transition-colors">License Agreement</a>
           </div>
        </div>
      </div>
    </footer>
  );
}
