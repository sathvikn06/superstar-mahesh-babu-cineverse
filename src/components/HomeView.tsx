import React from 'react';
import { motion, useScroll, useTransform } from 'motion/react';
import { useThemeContext } from '../context/ThemeContext';
import { MOVIES } from '../data/movies';
import { ParticleCanvas } from './ParticleCanvas';
import { Play } from 'lucide-react';
import { CharacterVault } from './CharacterVault';
import { LegacyTimeline } from './LegacyTimeline';

export function HomeView() {
  const { setActiveMovie } = useThemeContext();
  const { scrollY } = useScroll();
  const yParallax = useTransform(scrollY, [0, 1000], [0, 300]);
  const opacityFade = useTransform(scrollY, [0, 500], [1, 0]);

  return (
    <motion.div 
      initial={{ opacity: 0 }} 
      animate={{ opacity: 1 }} 
      exit={{ opacity: 0 }}
      transition={{ duration: 1 }}
      className="min-h-screen w-full relative bg-black text-white overflow-hidden"
    >
      <ParticleCanvas color="rgba(200, 200, 255, 0.4)" />

      {/* Hero Section */}
      <motion.section 
        style={{ y: yParallax, opacity: opacityFade }}
        className="relative h-screen flex flex-col items-center justify-center text-center z-10 px-4"
      >
        <motion.div
           initial={{ y: 50, opacity: 0 }}
           animate={{ y: 0, opacity: 1 }}
           transition={{ delay: 0.2, duration: 1, ease: 'easeOut' }}
           className="max-w-4xl"
        >
          <h2 className="text-sm md:text-lg font-mono tracking-[0.5em] text-neutral-400 mb-6 uppercase">The Universe of</h2>
          <h1 className="text-6xl md:text-9xl font-bold tracking-tight mb-8 font-sans bg-clip-text text-transparent bg-gradient-to-b from-white via-neutral-200 to-neutral-600">
            MAHESH BABU
          </h1>
          <p className="text-xl md:text-2xl text-neutral-400 font-light max-w-2xl mx-auto leading-relaxed">
            Experience the cinematic multiverse. Two decades of transcending boundaries, redefining action, and captivating millions.
          </p>
        </motion.div>
        
        <motion.div 
          animate={{ y: [0, 10, 0] }} 
          transition={{ repeat: Infinity, duration: 2 }}
          className="absolute bottom-12 flex flex-col items-center opacity-50"
        >
          <span className="text-xs tracking-[0.2em] mb-2 font-mono uppercase">Enter the Multiverse</span>
          <div className="w-px h-16 bg-gradient-to-b from-white to-transparent" />
        </motion.div>
      </motion.section>

      {/* Movies Gallery */}
      <section className="relative z-20 py-32 px-4 md:px-12 bg-gradient-to-t from-black via-black/90 to-transparent">
        <h3 className="text-2xl font-mono tracking-widest text-neutral-500 mb-16 uppercase ml-4">Select Universe</h3>
        
        <div className="flex overflow-x-auto pb-16 pt-8 snap-x snap-mandatory hide-scrollbar gap-8 px-4">
          {MOVIES.map((movie, index) => (
            <motion.div
              key={movie.id}
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: '-100px' }}
              transition={{ delay: index * 0.1, duration: 0.8 }}
              onClick={() => setActiveMovie(movie)}
              className="relative shrink-0 w-[280px] md:w-[400px] aspect-[2/3] snap-center cursor-pointer group rounded-xl overflow-hidden shadow-2xl"
            >
              {/* Poster BG */}
              <img 
                src={movie.posterUrl} 
                alt={movie.title}
                className="absolute inset-0 w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110 group-hover:blur-sm"
              />
              
              {/* Gradients */}
              <div className={`absolute inset-0 bg-gradient-to-t ${movie.theme.base} opacity-60 group-hover:opacity-90 transition-opacity duration-700`} />
              <div className="absolute inset-0 bg-black/20 group-hover:bg-transparent transition-colors duration-700" />
              
              {/* Content */}
              <div className="absolute inset-0 p-8 flex flex-col justify-end transform translate-y-8 group-hover:translate-y-0 transition-transform duration-700">
                <div className="text-sm font-mono tracking-widest text-white/50 mb-2">{movie.year}</div>
                <h4 className="text-4xl font-bold text-white mb-2 tracking-tight">{movie.title}</h4>
                <div className={`w-12 h-1 bg-current ${movie.theme.accent} mb-4 transform origin-left scale-x-0 group-hover:scale-x-100 transition-transform duration-700 delay-100`} />
                <p className="text-white/80 text-sm line-clamp-3 opacity-0 group-hover:opacity-100 transition-opacity duration-700 delay-200">
                  {movie.synopsis}
                </p>
                <div className="mt-6 flex items-center space-x-2 text-white opacity-0 group-hover:opacity-100 transition-opacity duration-700 delay-300">
                  <div className="p-3 rounded-full bg-white/20 backdrop-blur-md">
                    <Play className="w-4 h-4" />
                  </div>
                  <span className="text-xs font-mono uppercase tracking-widest">Enter View</span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      <CharacterVault />
      <LegacyTimeline />

      <style dangerouslySetInnerHTML={{__html: `
        .hide-scrollbar::-webkit-scrollbar {
          display: none;
        }
        .hide-scrollbar {
          -ms-overflow-style: none;
          scrollbar-width: none;
        }
      `}} />
    </motion.div>
  );
}
