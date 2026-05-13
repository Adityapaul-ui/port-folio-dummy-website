import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ChevronDown, HelpCircle } from 'lucide-react';
import { cn } from '../lib/utils';

export function FAQ() {
  const faqs = [
    {
      q: "What license comes with the templates?",
      a: "Every template purchase includes a Standard Commercial License, allowing use for one personal or client project. Extended licenses for multiple projects are available upon request."
    },
    {
      q: "Do you offer custom customization services?",
      a: "Yes! While my templates are designed to be intuitive, I offer a 'Launch Concierge' package where I customize the template to match your branding perfectly."
    },
    {
      q: "What tech stack do you use for custom builds?",
      a: "I specialize in React, TypeScript, and Node.js. For 3D experiences, I utilize Three.js and GLSL. Every project is built with performance and scalability as the top priority."
    },
    {
      q: "How long does a custom project usually take?",
      a: "Typical custom builds range from 4 to 12 weeks depending on complexity. MVPs can often be delivered in under 3 weeks."
    },
    {
      q: "Is there support for the templates after purchase?",
      a: "Absolutely. All templates come with documented installation guides and 6 months of bug-fix support via email."
    },
    {
      q: "Can I upgrade from a template to a custom build later?",
      a: "Yes, and I'll credit the cost of your template purchase toward your custom engineering invoice."
    }
  ];

  const [activeIndex, setActiveIndex] = useState<number | null>(0);

  return (
    <section className="py-24 max-w-4xl mx-auto px-6">
      <div className="flex flex-col items-center text-center mb-16">
        <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center text-primary mb-6 border border-primary/20">
           <HelpCircle size={32} />
        </div>
        <h2 className="text-4xl md:text-6xl font-bold mb-4">Common <span className="text-primary italic">Inquiries</span></h2>
      </div>

      <div className="space-y-4">
        {faqs.map((faq, idx) => (
          <div key={idx} className={cn(
            "rounded-3xl border border-white/5 transition-all duration-300",
            activeIndex === idx ? "bg-white/5" : "hover:bg-white/5"
          )}>
            <button
              onClick={() => setActiveIndex(activeIndex === idx ? null : idx)}
              className="w-full px-8 py-6 flex justify-between items-center text-left"
            >
              <span className="text-xl font-bold">{faq.q}</span>
              <motion.div
                animate={{ rotate: activeIndex === idx ? 180 : 0 }}
                className="text-white/40"
              >
                <ChevronDown />
              </motion.div>
            </button>
            <AnimatePresence>
              {activeIndex === idx && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: 'auto', opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  className="overflow-hidden"
                >
                  <div className="px-8 pb-8 text-white/50 leading-relaxed border-t border-white/5 pt-4">
                    {faq.a}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        ))}
      </div>
    </section>
  );
}
