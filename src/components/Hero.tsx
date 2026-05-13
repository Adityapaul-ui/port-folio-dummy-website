import { Canvas } from '@react-three/fiber';
import { OrbitControls, Stage } from '@react-three/drei';
import { motion } from 'motion/react';
import { CodeCube } from './CodeCube';
import { ArrowRight, Terminal } from 'lucide-react';

export function Hero() {
  return (
    <section className="relative min-h-screen flex items-center pt-20 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 w-full grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
        
        {/* Left Content */}
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="z-10"
        >
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 border border-primary/20 text-primary text-xs font-bold mb-6">
            <Terminal size={14} />
            WEB ARCHITECT & TEMPLATE CRAFTSMAN
          </div>
          
          <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold leading-[0.9] mb-8">
            Websites that <span className="text-primary">load</span> in milliseconds.
          </h1>
          
          <p className="text-lg text-white/60 max-w-xl mb-10 leading-relaxed">
            I bridge the gap between high-end design and enterprise-grade code. 
            Buy a ready-made template or book a custom build for your next big idea.
          </p>
          
          <div className="flex flex-wrap gap-4">
            <button className="bg-accent text-onyx px-8 py-4 rounded-full font-bold flex items-center gap-2 hover:scale-105 transition-transform">
              Browse Templates <ArrowRight size={20} />
            </button>
            <button className="border border-white/20 hover:bg-white/5 text-white px-8 py-4 rounded-full font-bold transition-all">
              Hire Me
            </button>
          </div>
        </motion.div>

        {/* Right 3D Interaction */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, delay: 0.2 }}
          className="h-[400px] lg:h-[600px] relative mt-10 lg:mt-0"
        >
          {/* Mobile Video Fallback (Mocked as a video loop container) */}
          <div className="absolute inset-0 z-0 lg:hidden">
             <div className="w-full h-full rounded-2xl bg-gradient-to-br from-primary/20 to-onyx flex items-center justify-center border border-white/10 overflow-hidden">
                <div className="absolute inset-0 animate-pulse bg-primary/10" />
                <Terminal className="text-primary opacity-20 w-32 h-32" />
             </div>
          </div>

          <Canvas dpr={[1, 2]} className="cursor-grab active:cursor-grabbing hidden lg:block">
            <Stage environment="city" intensity={0.5}>
              <CodeCube />
            </Stage>
            <OrbitControls enableZoom={false} makeDefault />
          </Canvas>

          {/* Social Proof Bar Floating */}
          <div className="absolute bottom-4 left-0 right-0 lg:-left-20 lg:right-auto z-20">
             <motion.div 
               initial={{ y: 20, opacity: 0 }}
               animate={{ y: 0, opacity: 1 }}
               transition={{ delay: 1 }}
               className="glass px-6 py-4 rounded-2xl flex items-center gap-6"
             >
                <div className="text-center">
                  <div className="text-accent text-xl font-bold">95+</div>
                  <div className="text-[10px] text-white/50 uppercase tracking-widest leading-tight">PageSpeed<br/>Average</div>
                </div>
                <div className="w-[1px] h-10 bg-white/10" />
                <div className="text-center">
                  <div className="text-primary text-xl font-bold">50K+</div>
                  <div className="text-[10px] text-white/50 uppercase tracking-widest leading-tight">Monthly<br/>Views</div>
                </div>
             </motion.div>
          </div>
        </motion.div>
      </div>

      {/* Decorative background elements */}
      <div className="absolute top-1/4 -right-20 w-96 h-96 bg-primary/10 blur-[120px] rounded-full pointer-events-none" />
      <div className="absolute -bottom-20 -left-20 w-96 h-96 bg-accent/5 blur-[120px] rounded-full pointer-events-none" />
    </section>
  );
}
