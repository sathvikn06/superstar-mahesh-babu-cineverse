import React from 'react';
import { motion, useScroll, useTransform } from 'motion/react';
import { useThemeContext } from '../context/ThemeContext';
import { CinematicPlayer } from './CinematicPlayer';
import { ArrowLeft, PlayCircle, Star, Quote } from 'lucide-react';
import { CHARACTERS } from '../data/movies';

export function MovieDetailView() {
  const { activeMovie, setActiveMovie, setCinemaMode, cinemaMode } = useThemeContext();
  const { scrollY } = useScroll();
  const yParallax = useTransform(scrollY, [0, 800], [0, 250]);

  if (!activeMovie) return null;

  const characters = CHARACTERS.filter(c => c.movie === activeMovie.title);

  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 1 }}
      className={`min-h-screen w-full relative bg-black text-white selection:bg-white/20`}
    >
      {/* Blurred Backgrop */}
      <div className="fixed inset-0 z-0">
        <img 
          src={activeMovie.bgUrl} 
          alt="background"
          className="w-full h-full object-cover opacity-30 blur-[100px] scale-110 saturate-150"
        />
        <div className={`absolute inset-0 bg-gradient-to-b ${activeMovie.theme.base} opacity-80`} />
      </div>

      {/* Navigation Layer */}
      <div className="fixed top-0 left-0 w-full p-6 z-50 flex justify-between items-center bg-gradient-to-b from-black/80 to-transparent">
        <button 
          onClick={() => setActiveMovie(null)}
          className="flex items-center space-x-3 group hover:text-white/70 transition-colors"
        >
          <div className="p-3 rounded-full bg-white/10 backdrop-blur-md group-hover:-translate-x-2 transition-transform">
            <ArrowLeft className="w-5 h-5" />
          </div>
          <span className="font-mono text-sm tracking-widest uppercase">Return to Multiverse</span>
        </button>
      </div>

      <div className="relative z-10">
        {/* Cinematic Hero */}
        <motion.section 
          style={{ y: yParallax }}
          className="min-h-screen flex flex-col justify-end pb-32 px-6 md:px-16"
        >
          <div className="max-w-5xl">
             <motion.div 
               initial={{ opacity: 0, y: 30 }}
               animate={{ opacity: 1, y: 0 }}
               transition={{ duration: 1, delay: 0.3 }}
               className="flex items-center space-x-6 mb-8"
             >
                <div className="px-4 py-1.5 rounded-full border border-white/20 backdrop-blur-md text-xs font-mono tracking-widest uppercase">
                  {activeMovie.year}
                </div>
                <div className="text-sm font-light tracking-wide text-white/60">
                  Directed by <span className="text-white font-medium">{activeMovie.director}</span>
                </div>
             </motion.div>

             <motion.h1 
                initial={{ opacity: 0, y: 50, scale: 0.95 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                transition={{ duration: 1.2, delay: 0.4, ease: [0.16, 1, 0.3, 1] }}
                className={`text-6xl md:text-[9rem] font-black tracking-tighter leading-none mb-6 ${activeMovie.theme.accent}`}
             >
                {activeMovie.title}
             </motion.h1>
             
             <motion.p 
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 1, delay: 0.8 }}
                className="text-2xl md:text-4xl font-light text-white/80 max-w-3xl leading-relaxed mb-12"
             >
                "{activeMovie.tagline}"
             </motion.p>
             
             <motion.div 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 1, delay: 1 }}
                className="flex items-center space-x-8"
             >
               <button 
                  onClick={() => setCinemaMode(true)}
                  className={`flex items-center space-x-4 px-8 py-4 rounded-full bg-white text-black font-semibold tracking-wide hover:scale-105 transition-transform`}
               >
                 <PlayCircle className="w-6 h-6" />
                 <span>Enter Cinema Mode</span>
               </button>
               
               <div className="flex flex-col">
                 <span className="text-xs text-white/50 font-mono tracking-widest uppercase mb-1">Box Office Global</span>
                 <span className="text-xl font-medium tracking-wide">{activeMovie.boxOffice}</span>
               </div>
             </motion.div>
          </div>
        </motion.section>

        {/* Content Layers */}
        <section className={`relative py-32 px-6 md:px-16 ${activeMovie.theme.surface} backdrop-blur-2xl border-t border-white/10`}>
           <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-12 gap-16">
              
              {/* Synopsis & Cast */}
              <div className="md:col-span-4 space-y-16">
                 <motion.div
                    initial={{ opacity: 0, x: -50 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8 }}
                 >
                   <h3 className={`text-xs font-mono tracking-[0.2em] uppercase mb-6 ${activeMovie.theme.accent}`}>Synopsis</h3>
                   <p className="text-lg leading-relaxed text-white/70 font-light">{activeMovie.synopsis}</p>
                 </motion.div>

                 <motion.div
                    initial={{ opacity: 0, x: -50 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8, delay: 0.2 }}
                 >
                   <h3 className={`text-xs font-mono tracking-[0.2em] uppercase mb-6 ${activeMovie.theme.accent}`}>Primary Cast</h3>
                   <ul className="space-y-4">
                     {activeMovie.cast.map(actor => (
                       <li key={actor} className="flex items-center space-x-4 text-white/80 border-b border-white/10 pb-4">
                         <Star className="w-4 h-4 opacity-50" />
                         <span>{actor}</span>
                       </li>
                     ))}
                   </ul>
                 </motion.div>

                 {characters.length > 0 && (
                   <motion.div
                      initial={{ opacity: 0, x: -50 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.8, delay: 0.4 }}
                   >
                     <h3 className={`text-xs font-mono tracking-[0.2em] uppercase mb-6 ${activeMovie.theme.accent}`}>Iconic Character</h3>
                     {characters.map(char => (
                        <div key={char.id} className="relative p-6 rounded-xl border border-white/10 bg-black/40 overflow-hidden group">
                           <div className="relative z-10">
                              <h4 className="text-2xl font-bold mb-2">{char.name}</h4>
                              <Quote className="w-8 h-8 text-white/20 mb-2" />
                              <p className="text-sm font-light text-white/70 italic mb-4">"{char.quote}"</p>
                              <p className="text-xs text-white/50 leading-relaxed">{char.description}</p>
                           </div>
                           <img src={char.imageUrl} alt={char.name} className="absolute right-0 top-0 h-full opacity-20 group-hover:scale-110 transition-transform duration-1000 object-cover mask-image-gradient-l" />
                        </div>
                     ))}
                   </motion.div>
                 )}
              </div>

              {/* Gallery */}
              <div className="md:col-span-8 flex flex-col space-y-8">
                 <h3 className={`text-xs font-mono tracking-[0.2em] uppercase mb-2 ${activeMovie.theme.accent}`}>Visual Archives</h3>
                 {activeMovie.gallery.map((img, i) => (
                    <motion.div 
                       key={img.id}
                       initial={{ opacity: 0, y: 50 }}
                       whileInView={{ opacity: 1, y: 0 }}
                       viewport={{ once: true }}
                       transition={{ duration: 0.8, delay: i * 0.2 }}
                       className="relative w-full aspect-[16/9] rounded-2xl overflow-hidden shadow-2xl"
                    >
                      <img src={img.url} alt={img.alt} className="absolute inset-0 w-full h-full object-cover hover:scale-105 transition-transform duration-1000" />
                    </motion.div>
                 ))}
                 
                 <motion.div
                    initial={{ opacity: 0, y: 50 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8, delay: 0.4 }}
                    className="pt-16"
                 >
                    <h3 className={`text-xs font-mono tracking-[0.2em] uppercase mb-8 ${activeMovie.theme.accent}`}>Theatrical Trailer</h3>
                    <CinematicPlayer 
                       videoId={activeMovie.trailerId} 
                       frameStyle={activeMovie.theme.frameStyle} 
                    />
                 </motion.div>
              </div>

           </div>
        </section>
      </div>

      {/* Cinema Mode Fullscreen Overlay */}
      {cinemaMode && (
         <div className="fixed inset-0 z-[100] bg-black flex flex-col justify-center items-center">
            <CinematicPlayer 
               videoId={activeMovie.teaserId} 
               frameStyle={activeMovie.theme.frameStyle} 
               autoPlay
               onClose={() => setCinemaMode(false)}
            />
         </div>
      )}

      <style dangerouslySetInnerHTML={{__html: `
        .mask-image-gradient-l {
           mask-image: linear-gradient(to right, transparent, black);
           -webkit-mask-image: linear-gradient(to right, transparent, black);
        }
      `}} />
    </motion.div>
  );
}
