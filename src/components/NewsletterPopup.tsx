import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, Mail, Send } from 'lucide-react';

export function NewsletterPopup() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => {
      const hasSeen = localStorage.getItem('newsletter_closed');
      if (!hasSeen) setIsVisible(true);
    }, 5000);

    return () => clearTimeout(timer);
  }, []);

  const closePopup = () => {
    setIsVisible(false);
    localStorage.setItem('newsletter_closed', 'true');
  };

  return (
    <AnimatePresence>
      {isVisible && (
        <div className="fixed inset-0 z-[100] flex items-end justify-center md:items-center p-6 bg-charcoal/80 backdrop-blur-sm">
          <motion.div
            initial={{ y: 100, opacity: 0, scale: 0.9 }}
            animate={{ y: 0, opacity: 1, scale: 1 }}
            exit={{ y: 100, opacity: 0, scale: 0.9 }}
            className="w-full max-w-lg glass p-10 rounded-[2.5rem] relative shadow-2xl border-white/10"
          >
            <button 
              onClick={closePopup}
              className="absolute top-6 right-6 text-white/30 hover:text-white transition-colors"
            >
              <X size={24} />
            </button>

            <div className="w-14 h-14 rounded-2xl bg-accent/10 flex items-center justify-center text-accent mb-8">
               <Mail size={28} />
            </div>

            <h3 className="text-3xl font-bold mb-4">Elite Tech Updates</h3>
            <p className="text-white/50 mb-8 leading-relaxed">
              Join 5,000+ engineers receiving bi-weekly tips on high-performance web architecture and first access to new templates.
            </p>

            <form onSubmit={(e) => { e.preventDefault(); closePopup(); }} className="space-y-4">
               <input
                 type="email"
                 placeholder="your@email.com"
                 className="w-full bg-white/5 border border-white/10 rounded-2xl px-6 py-4 focus:outline-none focus:border-accent transition-colors"
                 required
               />
               <button className="w-full bg-accent text-onyx py-4 rounded-2xl font-bold flex items-center justify-center gap-2 hover:scale-[1.02] active:scale-[0.98] transition-all">
                  Join The Inner Circle <Send size={18} />
               </button>
            </form>
            
            <p className="text-[10px] text-center text-white/20 mt-6 uppercase tracking-widest">No SPAM. Just Engineering Excellence.</p>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
