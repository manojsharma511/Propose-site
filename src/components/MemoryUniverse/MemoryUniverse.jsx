import React, { useState } from 'react';
import { useExperience } from '../../context/ExperienceContext';
import { useSoundEffects } from '../../hooks/useSoundEffects';
import { memoriesData } from '../../data/memories';
import { GlassCard } from '../ui/GlassCard';
import { RomanticButton } from '../ui/RomanticButton';
import { Mascot } from '../Mascot/Mascot';
import { Star, Sparkles, X, ArrowRight } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export const MemoryUniverse = () => {
  const { nextChapter, setMascotEmotion } = useExperience();
  const { playPop, playSparkle } = useSoundEffects();
  const [selected, setSelected] = useState(null);
  const [showFunny, setShowFunny] = useState(false);

  const handleSelectStar = (mem) => {
    setSelected(mem);
    setShowFunny(false);
    playPop();
    setMascotEmotion('excited');
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-[75vh] w-full px-4 max-w-2xl mx-auto text-center">
      <div className="mb-4">
        <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-pink-500/20 text-pink-300 text-xs font-semibold border border-pink-500/30">
          <Sparkles className="w-3.5 h-3.5 text-amber-300" />
          Humari Memory Universe ✨
        </span>
        <p className="text-xs text-pink-200/60 mt-1">Kisi bhi tare ko touch karo 👆</p>
      </div>

      <GlassCard glow className="w-full">
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 mb-6">
          {memoriesData.map((mem, i) => (
            <motion.button
              key={mem.id}
              whileHover={{ scale: 1.05, y: -4 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => handleSelectStar(mem)}
              className="p-4 rounded-2xl bg-white/5 border border-pink-500/20 flex flex-col items-center gap-2 cursor-pointer group text-center"
              animate={{ y: [0, -5, 0] }}
              transition={{ repeat: Infinity, duration: 2.5 + i * 0.2, ease: 'easeInOut' }}
            >
              <div className="w-10 h-10 rounded-full bg-pink-500/20 flex items-center justify-center group-hover:bg-pink-500/30 transition-colors">
                <Star className="w-5 h-5 text-amber-300 fill-amber-300" />
              </div>
              <span className="text-[10px] font-mono text-pink-300">{mem.date}</span>
              <span className="text-xs font-serif font-semibold text-white">{mem.title}</span>
            </motion.button>
          ))}
        </div>

        <RomanticButton onClick={() => { playSparkle(); nextChapter(); }} fullWidth icon={ArrowRight}>
          Love Radio Suno 🎵
        </RomanticButton>
      </GlassCard>

      {/* Memory Lightbox Modal */}
      <AnimatePresence>
        {selected && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelected(null)}
            className="fixed inset-0 bg-black/70 backdrop-blur-sm z-50 flex items-center justify-center p-4"
          >
            <motion.div
              initial={{ scale: 0.85, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.85, opacity: 0 }}
              onClick={e => e.stopPropagation()}
              className="w-full max-w-sm glass-card rounded-3xl p-6 border border-pink-500/30 shadow-glow-pink text-center"
            >
              <button onClick={() => setSelected(null)} className="absolute top-4 right-4 text-pink-300 hover:text-white">
                <X className="w-5 h-5" />
              </button>
              <Star className="w-10 h-10 text-amber-300 fill-amber-300 mx-auto mb-3" />
              <p className="text-[10px] font-mono text-pink-300 mb-1">{selected.date}</p>
              <h3 className="text-lg font-serif font-bold text-white mb-2">{selected.title}</h3>
              <p className="text-sm text-pink-200 italic mb-4">"{selected.caption}"</p>

              {!showFunny ? (
                <button
                  onClick={() => setShowFunny(true)}
                  className="text-xs text-pink-300/60 underline hover:text-pink-300"
                >
                  Asli caption dekhna? 👀
                </button>
              ) : (
                <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="p-2 rounded-xl bg-pink-500/20 border border-pink-400/30 text-xs text-pink-200 font-semibold">
                  😂 {selected.funnyCaption}
                </motion.div>
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};
