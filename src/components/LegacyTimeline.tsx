import React from 'react';
import { motion, useScroll, useTransform } from 'motion/react';
import { MILESTONES } from '../data/movies';

export function LegacyTimeline() {
  const { scrollYProgress } = useScroll();
  // We can track the section's intersection, but let's just do a simple scroll linked line
  
  return (
    <section className="relative z-20 py-32 px-4 md:px-12 bg-zinc-950">
      <div className="max-w-4xl mx-auto">
        <motion.div
           initial={{ opacity: 0, y: 50 }}
           whileInView={{ opacity: 1, y: 0 }}
           viewport={{ once: true }}
           transition={{ duration: 0.8 }}
           className="mb-24 text-center"
        >
          <h3 className="text-sm font-mono tracking-[0.3em] text-neutral-500 uppercase mb-4">Journey</h3>
          <h2 className="text-4xl md:text-5xl font-bold tracking-tight text-white">Awards & Legacy</h2>
        </motion.div>

        <div className="relative border-l border-white/10 pl-8 md:pl-16 ml-4 md:ml-0 space-y-24">
           {/* Animated glowing line */}
           <motion.div 
             className="absolute left-[-1px] top-0 bottom-0 w-[2px] bg-gradient-to-b from-amber-500 via-emerald-500 to-indigo-500"
             style={{ scaleY: scrollYProgress, transformOrigin: 'top' }}
           />

           {MILESTONES.map((stone, i) => (
             <motion.div 
               key={stone.year}
               initial={{ opacity: 0, x: 50 }}
               whileInView={{ opacity: 1, x: 0 }}
               viewport={{ once: true, margin: "-100px" }}
               transition={{ duration: 0.8, delay: i * 0.1 }}
               className="relative"
             >
                {/* Node */}
                <div className="absolute -left-10 md:-left-[70px] w-4 h-4 rounded-full bg-black border-2 border-amber-500 shadow-[0_0_15px_rgba(245,158,11,0.5)]" />
                
                <div className="text-amber-500 font-mono tracking-widest text-lg mb-2">{stone.year}</div>
                <h4 className="text-2xl md:text-3xl font-bold text-white mb-4">{stone.title}</h4>
                <p className="text-neutral-400 font-light leading-relaxed max-w-xl">{stone.description}</p>
             </motion.div>
           ))}
        </div>
      </div>
    </section>
  );
}
