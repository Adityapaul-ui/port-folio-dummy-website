import { motion } from 'motion/react';
import { ArrowUpRight, Zap, Layers, Cpu, Smartphone } from 'lucide-react';
import { cn } from '../lib/utils';

export function BentoGallery() {
  const projects = [
    {
      title: "Nova Dashboard",
      category: "SaaS Template",
      size: "col-span-2 row-span-2",
      image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=800&q=80",
      color: "bg-primary/20",
      accent: "text-primary"
    },
    {
      title: "60FPS Motion",
      category: "Core Feature",
      size: "col-span-1 row-span-1",
      icon: <Zap className="text-accent" />,
      desc: "Butter-smooth interaction."
    },
    {
      title: "Aura Mobile",
      category: "App Design",
      size: "col-span-1 row-span-2",
      image: "https://images.unsplash.com/photo-1551650975-87deedd944c3?auto=format&fit=crop&w=800&q=80",
      color: "bg-onyx",
      accent: "text-white"
    },
    {
      title: "Enterprise Ready",
      category: "Architecture",
      size: "col-span-1 row-span-1",
      icon: <Layers className="text-primary" />,
      desc: "Scalable folder structure."
    },
    {
      title: "Flux Portfolio",
      category: "Agency Template",
      size: "col-span-2 row-span-1",
      image: "https://images.unsplash.com/photo-1522542550221-31fd19575a2d?auto=format&fit=crop&w=800&q=80",
      color: "bg-accent/10",
      accent: "text-accent"
    }
  ];

  return (
    <section id="work" className="py-24 max-w-7xl mx-auto px-6">
      <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
        <div>
          <h2 className="text-4xl md:text-6xl font-bold mb-4">The Modular <br/> <span className="text-accent">Excellence</span></h2>
          <p className="text-white/50 max-w-md">Each project is a testament to technical precision and visual storytelling.</p>
        </div>
        <button className="flex items-center gap-2 text-white font-bold group">
          View All Projects <ArrowUpRight className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 auto-rows-[240px] gap-6">
        {projects.map((project, idx) => (
          <motion.div
            key={idx}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: idx * 0.1 }}
            className={cn(
              "group relative overflow-hidden rounded-3xl border border-white/5",
              project.size,
              project.color || "glass"
            )}
          >
            {project.image ? (
              <>
                <img 
                  src={project.image} 
                  alt={project.title}
                  className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-110 opacity-50 group-hover:opacity-80"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-onyx via-transparent to-transparent" />
                <div className="absolute bottom-6 left-6">
                   <p className="text-[10px] uppercase tracking-[0.2em] text-white/50 mb-1">{project.category}</p>
                   <h3 className="text-2xl font-bold">{project.title}</h3>
                </div>
              </>
            ) : (
              <div className="p-8 flex flex-col justify-between h-full">
                 <div className="w-12 h-12 rounded-2xl bg-white/5 flex items-center justify-center border border-white/10">
                    {project.icon}
                 </div>
                 <div>
                    <h3 className="text-xl font-bold mb-1">{project.title}</h3>
                    <p className="text-sm text-white/50">{project.desc}</p>
                 </div>
              </div>
            )}
            
            {/* Hover overlay for image projects */}
            {project.image && (
              <div className="absolute top-6 right-6 opacity-0 group-hover:opacity-100 transition-opacity">
                <div className="w-12 h-12 rounded-full bg-accent flex items-center justify-center text-onyx">
                  <ArrowUpRight strokeWidth={3} />
                </div>
              </div>
            )}
          </motion.div>
        ))}
      </div>
    </section>
  );
}
