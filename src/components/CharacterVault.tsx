import React from 'react';
import { motion } from 'motion/react';
import { CHARACTERS } from '../data/movies';

export function CharacterVault() {
  return (
    <section className="relative z-20 py-32 px-4 md:px-12 bg-black">
      <div className="max-w-7xl mx-auto">
        <motion.div
           initial={{ opacity: 0, y: 50 }}
           whileInView={{ opacity: 1, y: 0 }}
           viewport={{ once: true }}
           transition={{ duration: 0.8 }}
           className="mb-16 text-center"
        >
          <h3 className="text-sm font-mono tracking-[0.3em] text-neutral-500 uppercase mb-4">The Archives</h3>
          <h2 className="text-4xl md:text-5xl font-bold tracking-tight text-white">Character Vault</h2>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {CHARACTERS.map((char, index) => (
            <motion.div
              key={char.id}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: index * 0.1 }}
              className="relative p-8 rounded-2xl bg-zinc-900 overflow-hidden group h-[400px] flex flex-col justify-end"
            >
              <img 
                 src={char.imageUrl} 
                 alt={char.name}
                 className="absolute inset-0 w-full h-full object-cover opacity-40 group-hover:scale-110 group-hover:opacity-20 transition-all duration-1000 grayscale group-hover:grayscale-0"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black via-zinc-900/80 to-transparent" />
              
              <div className="relative z-10">
                <div className="text-xs font-mono text-amber-500 tracking-widest uppercase mb-2">{char.movie}</div>
                <h3 className="text-3xl font-bold text-white mb-4">{char.name}</h3>
                <p className="text-white/60 font-light italic mb-4">"{char.quote}"</p>
                <div className="h-0 opacity-0 group-hover:h-auto group-hover:opacity-100 transition-all duration-500 overflow-hidden">
                    <p className="text-sm text-neutral-400 mt-4 leading-relaxed">{char.description}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
