import { motion } from 'motion/react';
import { Search, Code2, Rocket } from 'lucide-react';

export function Process() {
  const steps = [
    {
      id: "01",
      title: "Discovery & Strategy",
      desc: "Deep diving into your brand, target audience, and business goals to architect the perfect roadmap.",
      icon: <Search className="text-accent" />,
    },
    {
      id: "02",
      title: "Engineering Excellence",
      desc: "Crafting a pixel-perfect, high-performance interface with top-tier tech stacks ensuring 60fps fluidity.",
      icon: <Code2 className="text-primary" />,
    },
    {
      id: "03",
      title: "Deployment & Growth",
      desc: "Seamless launch with global CDN distribution and post-launch support to ensure lasting success.",
      icon: <Rocket className="text-accent" />,
    }
  ];

  return (
    <section id="process" className="py-24 bg-onyx/50 border-y border-white/5 overflow-hidden">
      <div className="max-w-4xl mx-auto px-6">
        <div className="text-center mb-20">
          <h2 className="text-4xl md:text-6xl font-bold mb-6">The Success <span className="text-primary">Blueprint</span></h2>
          <p className="text-white/50">My methodology combines strategic foresight with technical mastery.</p>
        </div>

        <div className="relative">
          {/* Animated Line */}
          <div className="absolute left-8 top-0 bottom-0 w-[2px] bg-gradient-to-b from-primary via-accent to-primary opacity-20 hidden md:block" />
          
          <div className="space-y-24 relative">
            {steps.map((step, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.2 }}
                className="flex flex-col md:flex-row gap-8 items-start"
              >
                <div className="z-10 bg-charcoal border-2 border-white/10 w-16 h-16 rounded-2xl flex items-center justify-center shrink-0 shadow-[0_0_20px_rgba(0,0,0,0.5)]">
                   <div className="text-2xl">{step.icon}</div>
                </div>
                
                <div className="pt-2">
                  <span className="text-accent font-mono text-sm font-bold tracking-widest">{step.id}</span>
                  <h3 className="text-3xl font-bold mt-2 mb-4">{step.title}</h3>
                  <p className="text-lg text-white/50 leading-relaxed max-w-2xl">{step.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
