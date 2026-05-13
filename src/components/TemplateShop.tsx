import { motion } from 'motion/react';
import { Eye, ShoppingCart, Star } from 'lucide-react';

export function TemplateShop() {
  const templates = [
    {
      id: 1,
      name: "Prism Flow",
      price: "$69",
      category: "Portfolio",
      rating: 4.9,
      image: "https://images.unsplash.com/photo-1517292987719-0369a794ec0f?auto=format&fit=crop&w=800&q=80",
      speed: 99
    },
    {
      id: 2,
      name: "Nexus SaaS",
      price: "$129",
      category: "Dashboard",
      rating: 5.0,
      image: "https://images.unsplash.com/photo-1551288049-bbbda536339a?auto=format&fit=crop&w=800&q=80",
      speed: 98
    },
    {
      id: 3,
      name: "Ethereal E-com",
      price: "$89",
      category: "Store",
      rating: 4.8,
      image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=800&q=80",
      speed: 97
    }
  ];

  return (
    <section id="templates" className="py-24 bg-onyx">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col md:flex-row justify-between items-center mb-16 gap-6 text-center md:text-left">
          <div>
            <div className="text-accent text-xs font-bold tracking-[0.3em] mb-4 uppercase">The Vault</div>
            <h2 className="text-4xl md:text-6xl font-bold">Premium <span className="text-primary">Templates</span></h2>
          </div>
          <div className="flex gap-4">
             <button className="px-6 py-3 rounded-full border border-white/10 text-sm hover:bg-white/5 transition-colors">Portfolio</button>
             <button className="px-6 py-3 rounded-full border border-white/10 text-sm hover:bg-white/5 transition-colors">Business</button>
             <button className="px-6 py-3 rounded-full border border-white/10 text-sm hover:bg-white/5 transition-colors">Creative</button>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {templates.map((template) => (
            <motion.div
              key={template.id}
              whileHover={{ y: -10 }}
              className="glass rounded-3xl overflow-hidden group border border-white/5"
            >
              <div className="relative aspect-[4/3] overflow-hidden">
                 <img 
                   src={template.image} 
                   alt={template.name}
                   className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                 />
                 <div className="absolute inset-0 bg-onyx/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-4">
                    <button className="p-4 rounded-full bg-white text-onyx hover:bg-white/90 transition-colors">
                       <Eye size={20} />
                    </button>
                    <button className="p-4 rounded-full bg-accent text-onyx hover:bg-accent/90 transition-colors">
                       <ShoppingCart size={20} />
                    </button>
                 </div>
                 
                 {/* PageSpeed Badge */}
                 <div className="absolute top-4 left-4 glass px-3 py-1.5 rounded-lg flex items-center gap-2">
                    <div className="w-2 h-2 rounded-full bg-accent animate-pulse" />
                    <span className="text-[10px] font-bold">SPEED: {template.speed}</span>
                 </div>
              </div>

              <div className="p-8">
                <div className="flex justify-between items-start mb-4">
                  <div>
                    <h3 className="text-2xl font-bold mb-1">{template.name}</h3>
                    <p className="text-sm text-white/50">{template.category}</p>
                  </div>
                  <div className="text-xl font-bold font-heading text-accent">{template.price}</div>
                </div>

                <div className="flex items-center gap-2 mb-8">
                   <div className="flex gap-0.5">
                      {[1, 2, 3, 4, 5].map((star) => (
                         <Star key={star} size={12} fill={star <= Math.floor(template.rating) ? "#00FF41" : "none"} className={star <= Math.floor(template.rating) ? "text-accent" : "text-white/20"} />
                      ))}
                   </div>
                   <span className="text-xs font-bold">{template.rating}</span>
                </div>

                <div className="grid grid-cols-2 gap-4">
                   <button className="py-3 rounded-xl border border-white/10 hover:bg-white/5 font-bold text-sm transition-colors flex items-center justify-center gap-2">
                      Live Demo
                   </button>
                   <button className="py-3 rounded-xl bg-primary hover:bg-primary/90 font-bold text-sm transition-colors">
                      Purchase
                   </button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
