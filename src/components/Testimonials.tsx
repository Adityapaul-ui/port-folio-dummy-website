import { motion } from 'motion/react';
import { Star, Quote } from 'lucide-react';

export function Testimonials() {
  const testimonials = [
    {
      name: "Marcus Thorne",
      role: "CTO @ Zephyr",
      content: "The technical depth is unparalleled. Our new platform handles 10x traffic with half the load times. A literal game-changer for our infrastructure.",
      rating: 5,
      avatar: "https://i.pravatar.cc/150?u=marcus"
    },
    {
      name: "Elena Rossi",
      role: "Creative Director",
      content: "I've worked with dozens of devs, but none understand aesthetics like this. It's rare to find a 'Creative Engineer' who actually delivers on both fronts.",
      rating: 5,
      avatar: "https://i.pravatar.cc/150?u=elena"
    },
    {
      name: "Jack Harrison",
      role: "Indie Maker",
      content: "Purchased the 'Nexus' template and launched in 2 hours. The code quality is cleaner than most custom builds I've paid thousands for.",
      rating: 5,
      avatar: "https://i.pravatar.cc/150?u=jack"
    }
  ];

  return (
    <section className="py-24 relative">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col items-center text-center mb-20">
          <Quote size={40} className="text-accent mb-6 opacity-50" />
          <h2 className="text-4xl md:text-6xl font-bold mb-4 italic">High-Trust <br/> <span className="text-primary not-italic tracking-tighter uppercase">Partnerships</span></h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((t, idx) => (
            <motion.div
              key={idx}
              initial={{ scale: 0.9, opacity: 0 }}
              whileInView={{ scale: 1, opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              className="glass p-10 rounded-[2.5rem] relative group hover:bg-white/10 transition-colors"
            >
              <div className="flex gap-1 mb-6">
                 {[...Array(t.rating)].map((_, i) => (
                    <Star key={i} size={14} fill="#00FF41" className="text-accent" />
                 ))}
              </div>
              
              <p className="text-lg mb-8 text-white/70 italic leading-relaxed">"{t.content}"</p>
              
              <div className="flex items-center gap-4">
                 <img src={t.avatar} className="w-12 h-12 rounded-full grayscale group-hover:grayscale-0 transition-all border border-white/10" alt={t.name} />
                 <div>
                    <div className="font-bold">{t.name}</div>
                    <div className="text-xs text-white/40 uppercase tracking-widest">{t.role}</div>
                 </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
