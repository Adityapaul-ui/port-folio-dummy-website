import { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { Pipette, Sparkles } from 'lucide-react';

export function InteractivePlayground() {
  const [accentColor, setAccentColor] = useState("#00FF41");

  useEffect(() => {
    document.documentElement.style.setProperty('--color-accent', accentColor);
  }, [accentColor]);

  const presets = ["#00FF41", "#0C73EB", "#FF007A", "#FFD600", "#9D00FF"];

  return (
    <section className="py-24 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
        <div>
          <div className="inline-flex items-center gap-2 text-accent bg-accent/10 px-4 py-2 rounded-full text-xs font-bold mb-8">
            <Sparkles size={14} />
            LIVE CSS SANDBOX
          </div>
          <h2 className="text-4xl md:text-6xl font-bold mb-8 italic">The Site is <br/> Your <span className="text-accent underline decoration-wavy">Canvas</span>.</h2>
          <p className="text-lg text-white/50 mb-12">
            Technically superior doesn't mean rigid. Experiment with the platform's accent color in real-time. Witness the instant reactivity of my engineering framework.
          </p>

          <div className="glass p-8 rounded-3xl border-white/5 space-y-6">
            <div>
              <label className="block text-sm font-bold mb-4 flex items-center gap-2">
                <Pipette size={16} />
                CUSTOM ACCENT HEX:
              </label>
              <div className="flex gap-4">
                <div className="relative flex-1">
                  <input
                    type="text"
                    value={accentColor}
                    onChange={(e) => setAccentColor(e.target.value)}
                    className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-4 font-mono text-sm focus:outline-none focus:border-accent transition-colors"
                    placeholder="#FFFFFF"
                  />
                  <div 
                    className="absolute right-4 top-1/2 -translate-y-1/2 w-6 h-6 rounded-md border border-white/20"
                    style={{ backgroundColor: accentColor }}
                  />
                </div>
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold text-white/40 mb-3 uppercase tracking-widest">Global Presets:</label>
              <div className="flex gap-4">
                {presets.map((color) => (
                  <button
                    key={color}
                    onClick={() => setAccentColor(color)}
                    className="w-12 h-12 rounded-xl transition-transform hover:scale-110 active:scale-95 border border-white/10"
                    style={{ backgroundColor: color }}
                  />
                ))}
              </div>
            </div>
          </div>
        </div>

        <div className="relative">
           <div className="absolute inset-0 bg-accent/10 blur-[100px] rounded-full" />
           <div className="glass aspect-square rounded-[3rem] p-12 flex flex-col justify-between relative group overflow-hidden">
              <div className="text-accent text-6xl font-bold font-heading opacity-10 group-hover:opacity-20 transition-opacity">
                ENGINEERING
              </div>
              <div className="space-y-4">
                 <div className="h-4 w-full bg-accent/20 rounded-full overflow-hidden">
                    <motion.div 
                      className="h-full bg-accent"
                      animate={{ width: ["0%", "85%"] }}
                      transition={{ duration: 2, repeat: Infinity, repeatType: "reverse" }}
                    />
                 </div>
                 <div className="h-4 w-2/3 bg-white/10 rounded-full" />
                 <div className="h-4 w-1/2 bg-white/10 rounded-full" />
              </div>
              <div className="flex justify-between items-end">
                 <div>
                    <div className="text-3xl font-bold font-heading mb-1 tracking-tighter">PERFORMANCE</div>
                    <div className="text-accent text-xl font-mono">100 / 100 / 100</div>
                 </div>
                 <div className="text-6xl">🚀</div>
              </div>
           </div>
        </div>
      </div>
    </section>
  );
}
