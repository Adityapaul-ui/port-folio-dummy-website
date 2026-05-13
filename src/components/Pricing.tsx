import { motion } from 'motion/react';
import { Check, ArrowRight, Zap, ShieldCheck, Crown } from 'lucide-react';
import { cn } from '../lib/utils';

export function Pricing() {
  const tiers = [
    {
      name: "The Starter",
      price: "$2,500",
      icon: <Zap className="text-primary" />,
      desc: "Perfect for single-page MVPs and simple landing sites.",
      features: [
        "Single-page Motion Design",
        "CMS Integration (Basic)",
        "SEO Optimization",
        "2 Weeks Post-Launch Support",
        "Hosting Setup"
      ]
    },
    {
      name: "The Pro",
      price: "$6,000",
      icon: <ShieldCheck className="text-accent" />,
      desc: "Comprehensive full-stack solutions for growing brands.",
      popular: true,
      features: [
        "Up to 10 Custom Pages",
        "Interactive 3D Elements",
        "E-commerce Readiness",
        "Advanced Analytics",
        "1 Month VIP Support",
        "Copywriting Assistance"
      ]
    },
    {
      name: "The Enterprise",
      price: "Custom",
      icon: <Crown className="text-primary" />,
      desc: "Bespoke SaaS platforms and enterprise tools.",
      features: [
        "Unlimited Scaling",
        "Internal Tooling",
        "Third-party API Orchestration",
        "Ongoing Retainer Options",
        "White-glove Service",
        "24/7 Priority Support"
      ]
    }
  ];

  return (
    <section id="pricing" className="py-24 bg-onyx/30">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-20">
          <h2 className="text-4xl md:text-6xl font-bold mb-6">Investment <span className="text-accent">Model</span></h2>
          <p className="text-white/50 max-w-2xl mx-auto">Transparent pricing for premium results. No hidden fees, just pure engineering excellence.</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {tiers.map((tier, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              className={cn(
                "p-10 rounded-[3rem] border border-white/5 flex flex-col h-full relative group transition-all duration-500",
                tier.popular ? "bg-primary/5 border-primary/20 scale-105 z-10" : "glass"
              )}
            >
              {tier.popular && (
                <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-accent text-onyx px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-widest">
                  Best ROI
                </div>
              )}

              <div className="mb-10">
                 <div className="w-14 h-14 rounded-2xl bg-white/5 flex items-center justify-center border border-white/10 mb-6 group-hover:scale-110 transition-transform">
                   {tier.icon}
                 </div>
                 <h3 className="text-2xl font-bold mb-2">{tier.name}</h3>
                 <p className="text-sm text-white/40 mb-8">{tier.desc}</p>
                 <div className="text-4xl font-bold font-heading">{tier.price}<span className="text-sm font-normal text-white/40 ml-2">{tier.price !== "Custom" && "Starting"}</span></div>
              </div>

              <div className="space-y-4 mb-12 flex-1">
                 {tier.features.map((feature, i) => (
                   <div key={i} className="flex items-start gap-3">
                      <div className="mt-1 w-4 h-4 bg-accent/20 rounded-full flex items-center justify-center shrink-0">
                         <Check size={10} className="text-accent" />
                      </div>
                      <span className="text-sm text-white/70">{feature}</span>
                   </div>
                 ))}
              </div>

              <button className={cn(
                "w-full py-4 rounded-2xl font-bold transition-all flex items-center justify-center gap-2 group/btn",
                tier.popular ? "bg-primary text-white hover:bg-primary/90" : "bg-white/5 border border-white/10 hover:bg-white/10"
              )}>
                Start Project <ArrowRight size={18} className="group-hover/btn:translate-x-1 transition-transform" />
              </button>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
