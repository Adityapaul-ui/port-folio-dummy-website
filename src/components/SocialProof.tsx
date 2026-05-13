import { motion } from 'motion/react';

export function SocialProof() {
  const logos = [
    { name: 'React', icon: '⚛️' },
    { name: 'Vite', icon: '⚡' },
    { name: 'Three.js', icon: '🧊' },
    { name: 'Framer', icon: '🎭' },
    { name: 'Next.js', icon: '▲' },
    { name: 'Awwwards', icon: '🏆' },
    { name: 'SOTD', icon: '🌟' },
    { name: 'Tailwind', icon: '🌊' },
  ];

  return (
    <div className="py-12 border-y border-white/5 bg-onyx/50 overflow-hidden relative">
       <div className="absolute inset-y-0 left-0 w-40 bg-gradient-to-r from-charcoal to-transparent z-10" />
       <div className="absolute inset-y-0 right-0 w-40 bg-gradient-to-l from-charcoal to-transparent z-10" />
       
       <div className="flex animate-scroll whitespace-nowrap gap-20 items-center">
          {[...logos, ...logos, ...logos].map((logo, idx) => (
            <div key={idx} className="flex items-center gap-3 grayscale opacity-40 hover:grayscale-0 hover:opacity-100 transition-all cursor-default">
              <span className="text-2xl">{logo.icon}</span>
              <span className="font-heading font-bold text-xl uppercase tracking-tighter">{logo.name}</span>
            </div>
          ))}
       </div>
    </div>
  );
}
